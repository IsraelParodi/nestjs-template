// @ts-check
import tsPlugin from '@typescript-eslint/eslint-plugin';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';

/**
 * Architecture boundaries of the modular monolith (see ARCHITECTURE.md).
 * Enforced with `no-restricted-imports`; every business module is a bounded
 * context with hexagonal layers.
 */
const MODULES = [
  'users',
  'iam',
  'lov',
  'localities',
  'notifications',
  'complains',
  'quotations',
  'contact-us',
];
const LAYERS = ['domain', 'application', 'infrastructure', 'presentation'];

// A module may only reach another module through its public API (or, from its
// *.module.ts file, import the other Nest module to wire it).
const crossModulePattern = (self, { allowNestModule }) => ({
  regex: `^@(?!${self}/)(${MODULES.join('|')})/(?!public-api(/|$)${
    allowNestModule ? '|[\\w-]+\\.module$' : ''
  })`,
  message:
    'Modules are decoupled: import other modules only through `@<module>/public-api`.',
});

const frameworkPaths = (names) =>
  names.map((name) => ({
    name,
    message:
      'Framework/persistence details belong to the infrastructure layer.',
  }));

const layerRules = {
  domain: {
    paths: frameworkPaths([
      'typeorm',
      'express',
      'class-validator',
      'class-transformer',
    ]),
    patterns: [
      {
        regex: '^@nestjs/',
        message: 'The domain layer must be framework-agnostic.',
      },
      {
        regex: '(^|/)(application|infrastructure|presentation)(/|$)',
        message: 'The domain layer cannot depend on outer layers.',
      },
    ],
  },
  application: {
    paths: [
      ...frameworkPaths([
        'typeorm',
        'express',
        '@nestjs/typeorm',
        '@nestjs/jwt',
        '@nestjs/config',
        '@nestjs/core',
        'class-validator',
      ]),
      {
        name: '@nestjs/common',
        allowImportNames: ['Injectable', 'Inject', 'Logger', 'SetMetadata'],
        message:
          'The application layer only uses Nest for DI (Injectable/Inject) and logging.',
      },
    ],
    patterns: [
      {
        regex: '(^|/)(infrastructure|presentation)(/|$)',
        message:
          'The application layer depends on ports, never on adapters (infrastructure/presentation).',
      },
    ],
  },
  infrastructure: {
    paths: [],
    patterns: [
      {
        regex: '(^|/)presentation(/|$)',
        message: 'Driven adapters cannot depend on driving adapters.',
      },
    ],
  },
  presentation: {
    paths: frameworkPaths(['typeorm', '@nestjs/typeorm']),
    patterns: [
      {
        regex: '(^|/)(use-cases|persistence)(/|$)',
        message:
          'Controllers talk to inbound ports (use-case abstractions), not to implementations or persistence.',
      },
    ],
  },
};

const restrict = ({ paths = [], patterns = [] }) => ({
  'no-restricted-imports': ['error', { paths, patterns }],
});

const boundaryConfigs = MODULES.flatMap((mod) => [
  ...LAYERS.map((layer) => ({
    name: `boundaries/${mod}/${layer}`,
    files: [`src/${mod}/${layer}/**/*.ts`],
    rules: restrict({
      paths: layerRules[layer].paths,
      patterns: [
        crossModulePattern(mod, { allowNestModule: false }),
        ...layerRules[layer].patterns,
      ],
    }),
  })),
  {
    name: `boundaries/${mod}/public-api`,
    files: [`src/${mod}/public-api/**/*.ts`],
    rules: restrict({
      patterns: [
        crossModulePattern(mod, { allowNestModule: false }),
        {
          regex: `^(@${mod}/|\\.\\./)(domain|application|infrastructure|presentation)(/|$)`,
          message:
            'The public API is a published contract: it cannot expose module internals.',
        },
      ],
    }),
  },
  {
    name: `boundaries/${mod}/module`,
    files: [`src/${mod}/*.module.ts`],
    rules: restrict({
      patterns: [crossModulePattern(mod, { allowNestModule: true })],
    }),
  },
]);

const businessModulesPattern = {
  regex: `^@(${MODULES.join('|')})/`,
  message: 'The shared kernel cannot depend on business modules.',
};

const sharedConfigs = ['domain', 'application', 'infrastructure'].map(
  (layer) => ({
    name: `boundaries/shared/${layer}`,
    files: [`src/shared/${layer}/**/*.ts`],
    rules: restrict({
      paths: layerRules[layer].paths,
      patterns: [businessModulesPattern, ...layerRules[layer].patterns],
    }),
  }),
);

export default [
  {
    ignores: ['dist/**', 'coverage/**', 'node_modules/**', 'eslint.config.mjs'],
  },
  ...tsPlugin.configs['flat/recommended'],
  prettierRecommended,
  {
    languageOptions: {
      globals: { ...globals.node, ...globals.jest },
      sourceType: 'module',
    },
    rules: {
      '@typescript-eslint/interface-name-prefix': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  {
    name: 'boundaries/shared/module',
    files: ['src/shared/*.ts'],
    rules: restrict({ patterns: [businessModulesPattern] }),
  },
  ...sharedConfigs,
  ...boundaryConfigs,
];
