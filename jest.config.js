// Single Jest entry point with two projects:
//   unit -> src/**/*.spec.ts       (no infrastructure, fast)
//   e2e  -> test/e2e/*.e2e-spec.ts (real app + test database)
// Coverage is merged across both projects and must stay at 100%.

const moduleNameMapper = {
  ...Object.fromEntries(
    [
      'shared',
      'users',
      'iam',
      'lov',
      'localities',
      'notifications',
      'complains',
      'quotations',
      'contact-us',
    ].map((mod) => [`^@${mod}/(.*)$`, `<rootDir>/src/${mod}/$1`]),
  ),
  '^@test/(.*)$': '<rootDir>/test/$1',
};

const base = {
  rootDir: __dirname,
  moduleFileExtensions: ['js', 'json', 'ts'],
  testEnvironment: 'node',
  transform: { '^.+\\.(t|j)s$': 'ts-jest' },
  moduleNameMapper,
  modulePathIgnorePatterns: ['<rootDir>/dist/'],
};

/** @type {import('jest').Config} */
module.exports = {
  projects: [
    { ...base, displayName: 'unit', testMatch: ['<rootDir>/src/**/*.spec.ts'] },
    {
      ...base,
      displayName: 'e2e',
      testMatch: ['<rootDir>/test/e2e/**/*.e2e-spec.ts'],
      setupFilesAfterEnv: ['<rootDir>/test/global-setup.ts'],
    },
  ],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/main.ts', // process bootstrap (CORS, ports): exercised by running the app
    '!src/**/*.d.ts',
    '!src/**/*.spec.ts',
  ],
  coverageDirectory: 'coverage',
  coverageThreshold: {
    global: { statements: 100, branches: 100, functions: 100, lines: 100 },
  },
};
