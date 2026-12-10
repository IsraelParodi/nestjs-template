import { EmailMessage } from './messages';

export abstract class EmailSender {
  /** @throws ExternalServiceError when the provider rejects the message. */
  abstract send(message: EmailMessage): Promise<void>;
}
