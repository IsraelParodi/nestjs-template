import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import * as twilio from 'twilio';
import { ExternalServiceError } from '@shared/domain/errors';
import { SmsMessage } from '@notifications/application/ports/outbound/messages';
import { SmsSender } from '@notifications/application/ports/outbound/sms.sender';
import twilioConfig from '../../config/twilio.config';

@Injectable()
export class TwilioSmsSender implements SmsSender {
  private readonly logger = new Logger(TwilioSmsSender.name);
  private client?: twilio.Twilio;

  constructor(
    @Inject(twilioConfig.KEY)
    private readonly config: ConfigType<typeof twilioConfig>,
  ) {}

  /** Created on first use, so environments with sending disabled need no real credentials. */
  private get twilioClient(): twilio.Twilio {
    this.client ??= twilio(this.config.apiAccountSid, this.config.apiToken);
    return this.client;
  }

  async send({ recipient, message }: SmsMessage) {
    if (!this.config.enabled) {
      this.logger.debug(`SMS to ${recipient} skipped (sending disabled)`);
      return;
    }

    try {
      await this.twilioClient.messages.create({
        to: recipient,
        from: this.config.apiSender,
        body: message,
      });
      this.logger.log(`SMS sent successfully to ${recipient}`);
    } catch (error) {
      this.logger.error(
        `Cannot send sms to ${recipient}: ${JSON.stringify(error)}`,
      );
      throw new ExternalServiceError(`Cannot send sms to ${recipient}`);
    }
  }
}
