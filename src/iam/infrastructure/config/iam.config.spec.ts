import iamConfig from './iam.config';

describe('iam config', () => {
  const originalEnv = process.env;
  afterEach(() => (process.env = originalEnv));

  it('uses the production front-end and hides reset tokens in PROD', () => {
    process.env = {
      ...originalEnv,
      APP_ENV: 'PROD',
      PROD_BO_FRONTEND_URL: 'https://backoffice.example.com',
    };

    expect(iamConfig()).toEqual({
      passwordResetUrl: 'https://backoffice.example.com/auth/reset-password',
      exposeResetToken: false,
      signUpRoleId: 2,
    });
  });

  it('signs up admins and exposes reset tokens in TEST', () => {
    process.env = {
      ...originalEnv,
      APP_ENV: 'TEST',
      LOCAL_BO_FRONTEND_URL: 'http://localhost:4200',
    };

    expect(iamConfig()).toEqual({
      passwordResetUrl: 'http://localhost:4200/auth/reset-password',
      exposeResetToken: true,
      signUpRoleId: 1,
    });
  });
});
