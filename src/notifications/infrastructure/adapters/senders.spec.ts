import * as sgMail from '@sendgrid/mail';
import * as twilio from 'twilio';
import { EmailTemplate } from '@notifications/domain/value-objects/email-template.vo';
import { SendgridEmailSender } from './email/sendgrid-email.sender';
import { TwilioSmsSender } from './sms/twilio-sms.sender';

jest.mock('@sendgrid/mail', () => ({ setApiKey: jest.fn(), send: jest.fn() }));
jest.mock('twilio', () => jest.fn());

describe('Notification senders with delivery disabled', () => {
  beforeEach(() => jest.clearAllMocks());

  it('SendGrid is neither configured nor called', async () => {
    const sender = new SendgridEmailSender({
      apiKey: 'SG.key',
      apiSender: 'noreply@example.com',
      enabled: false,
    });

    await sender.send({
      recipient: 'user@example.com',
      subject: 'Hi',
      templateId: EmailTemplate.WELCOME,
      body: {},
    });

    expect(sgMail.setApiKey).not.toHaveBeenCalled();
    expect(sgMail.send).not.toHaveBeenCalled();
  });

  it('Twilio client is never created', async () => {
    const sender = new TwilioSmsSender({
      apiAccountSid: 'AC123',
      apiToken: 'token',
      apiSender: '+1',
      enabled: false,
    });

    await sender.send({ recipient: '+51999999999', message: 'Hi' });

    expect(twilio).not.toHaveBeenCalled();
  });
});
