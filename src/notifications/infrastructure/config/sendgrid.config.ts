import { registerAs } from '@nestjs/config';

export default registerAs('sendgrid', () => ({
  apiKey: process.env.SENDGRID_API_KEY,
  apiSender: process.env.SENDGRID_API_SENDER,
  // Messages are only delivered in these environments.
  enabled: ['PROD', 'TEST'].includes(process.env.APP_ENV),
}));
