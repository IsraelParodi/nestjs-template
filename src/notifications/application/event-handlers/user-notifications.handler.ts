import { Injectable } from '@nestjs/common';
import { OnIntegrationEvent } from '@shared/application/events';
import { UserAccessChangedEvent, UserRegisteredEvent } from '@users/public-api';
import { EmailTemplate } from '@notifications/domain/value-objects/email-template.vo';
import { EmailSender } from '../ports/outbound/email.sender';
import { SmsSender } from '../ports/outbound/sms.sender';

@Injectable()
export class UserNotificationsHandler {
  constructor(
    private readonly emailSender: EmailSender,
    private readonly smsSender: SmsSender,
  ) {}

  @OnIntegrationEvent(UserRegisteredEvent)
  async onUserRegistered(event: UserRegisteredEvent): Promise<void> {
    await Promise.all([
      this.emailSender.send({
        recipient: event.email,
        subject: 'Melvan - Bienvenido a Melvan',
        templateId: EmailTemplate.WELCOME,
        body: { password: event.initialPassword },
      }),
      this.emailSender.send({
        recipient: event.email,
        subject: 'Melvan - Nuevo usuario registrado',
        templateId: EmailTemplate.MELVAN_NEW_USER,
        body: { email: event.email },
      }),
      this.smsSender.send({
        recipient: event.phone,
        message: 'Bienvenido, ahora es usuario!',
      }),
    ]);
  }

  @OnIntegrationEvent(UserAccessChangedEvent)
  async onUserAccessChanged(event: UserAccessChangedEvent): Promise<void> {
    await this.emailSender.send({
      recipient: event.email,
      subject: 'Melvan - Datos de acceso actualizados',
      templateId: EmailTemplate.USER_ACCESS_CHANGE,
      body: {},
    });
  }
}
