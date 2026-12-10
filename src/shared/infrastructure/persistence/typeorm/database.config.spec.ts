import { buildDatabaseOptions } from './database.config';

describe('buildDatabaseOptions', () => {
  it('enables TLS with the CA certificate in production', () => {
    expect(
      buildDatabaseOptions({ APP_ENV: 'PROD', CA_CERT: 'cert' }),
    ).toMatchObject({ ssl: { ca: 'cert' }, logging: false });
  });

  it('connects without TLS and logs queries in development', () => {
    expect(
      buildDatabaseOptions({ APP_ENV: 'DEV', DATABASE_PORT: '5432' }),
    ).toMatchObject({ ssl: false, logging: true, port: 5432 });
  });
});
