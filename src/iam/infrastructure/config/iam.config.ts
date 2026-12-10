import { registerAs } from '@nestjs/config';

export default registerAs('iam', () => {
  // Evaluated lazily, after ConfigModule has loaded the .env file.
  const env = process.env.APP_ENV;
  const backofficeUrls: Record<string, string | undefined> = {
    LOCAL: process.env.LOCAL_BO_FRONTEND_URL,
    TEST: process.env.LOCAL_BO_FRONTEND_URL,
    DEV: process.env.DEV_BO_FRONTEND_URL,
    PROD: process.env.PROD_BO_FRONTEND_URL,
  };

  return {
    passwordResetUrl: `${backofficeUrls[env]}/auth/reset-password`,
    exposeResetToken: ['DEV', 'TEST'].includes(env),
    // Role ids seeded by the migrations: 1 = admin, 2 = customer.
    signUpRoleId: env === 'TEST' ? 1 : 2,
  };
});
