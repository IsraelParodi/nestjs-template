import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import * as sgMail from '@sendgrid/mail';
import { ExternalServiceError } from '@shared/domain/errors';
import { EmailSender } from '@notifications/application/ports/outbound/email.sender';
import { EmailMessage } from '@notifications/application/ports/outbound/messages';
import sendgridConfig from '../../config/sendgrid.config';

@Injectable()
export class SendgridEmailSender implements EmailSender {
  private readonly logger = new Logger(SendgridEmailSender.name);

  constructor(
    @Inject(sendgridConfig.KEY)
    private readonly config: ConfigType<typeof sendgridConfig>,
  ) {
    // Only configure the provider where emails are actually delivered.
    if (config.enabled) sgMail.setApiKey(config.apiKey);
  }

  async send({ recipient, subject, templateId, body }: EmailMessage) {
    if (!this.config.enabled) {
      this.logger.debug(`Email to ${recipient} skipped (sending disabled)`);
      return;
    }

    try {
      await sgMail.send({
        templateId,
        from: this.config.apiSender,
        to: recipient,
        dynamicTemplateData: { ...body, subject },
        mailSettings: { spamCheck: { enable: false } },
      });
      this.logger.log(`Mail sent successfully to ${recipient}`);
    } catch (error) {
      this.logger.error(
        `Cannot send email to ${recipient}: ${JSON.stringify(error)}`,
      );
      throw new ExternalServiceError(`Cannot send email to ${recipient}`);
    }
  }
}
