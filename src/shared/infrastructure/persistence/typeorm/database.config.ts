import { TypeOrmModuleOptions } from '@nestjs/typeorm';

/** Builds the TypeORM connection options from the environment. */
export function buildDatabaseOptions(
  env: NodeJS.ProcessEnv = process.env,
): TypeOrmModuleOptions {
  return {
    type: 'postgres',
    host: env.DATABASE_HOST,
    port: +env.DATABASE_PORT,
    username: env.DATABASE_USER,
    password: env.DATABASE_PASSWORD,
    database: env.DATABASE_NAME,
    autoLoadEntities: true,
    synchronize: false,
    logging: ['STAGING', 'DEV'].includes(env.APP_ENV),
    ssl: ['PROD', 'STAGING'].includes(env.APP_ENV)
      ? { ca: env.CA_CERT }
      : false,
  };
}
