import { EmailTemplate } from '@notifications/domain/value-objects/email-template.vo';

export interface EmailMessage {
  recipient: string;
  subject: string;
  templateId: EmailTemplate;
  body: Record<string, string | number>;
}

export interface SmsMessage {
  recipient: string;
  message: string;
}
