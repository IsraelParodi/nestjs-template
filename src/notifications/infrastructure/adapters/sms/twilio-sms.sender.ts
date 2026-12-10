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
  private readonly client: twilio.Twilio;

  constructor(
    @Inject(twilioConfig.KEY)
    private readonly config: ConfigType<typeof twilioConfig>,
  ) {
    this.client = twilio(config.apiAccountSid, config.apiToken);
  }

  async send({ recipient, message }: SmsMessage) {
    if (!this.config.enabled) return;

    try {
      await this.client.messages.create({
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
