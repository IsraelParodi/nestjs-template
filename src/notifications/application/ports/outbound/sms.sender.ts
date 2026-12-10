import { SmsMessage } from './messages';

export abstract class SmsSender {
  /** @throws ExternalServiceError when the provider rejects the message. */
  abstract send(message: SmsMessage): Promise<void>;
}
