import { Injectable } from '@nestjs/common';
import { OnIntegrationEvent } from '@shared/application/events';
import { PasswordResetRequestedEvent } from '@iam/public-api';
import { EmailTemplate } from '@notifications/domain/value-objects/email-template.vo';
import { EmailSender } from '../ports/outbound/email.sender';

@Injectable()
export class AuthNotificationsHandler {
  constructor(private readonly emailSender: EmailSender) {}

  @OnIntegrationEvent(PasswordResetRequestedEvent)
  async onPasswordResetRequested(
    event: PasswordResetRequestedEvent,
  ): Promise<void> {
    await this.emailSender.send({
      recipient: event.email,
      subject: 'Melvan - Solicitud de cambio de contraseña',
      templateId: EmailTemplate.USER_FORGOT_PASSWORD,
      body: { changePasswordUrl: event.resetLink },
    });
  }
}
