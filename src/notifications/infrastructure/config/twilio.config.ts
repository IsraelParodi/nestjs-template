import { registerAs } from '@nestjs/config';

export default registerAs('twilio', () => ({
  apiAccountSid: process.env.TWILIO_API_ACCOUNT_SID,
  apiToken: process.env.TWILIO_API_TOKEN,
  apiSender: process.env.TWILIO_API_SENDER,
  // Messages are only delivered in these environments.
  enabled: ['PROD', 'TEST'].includes(process.env.APP_ENV),
}));
