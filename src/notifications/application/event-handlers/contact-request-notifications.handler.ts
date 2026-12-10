import { Injectable } from '@nestjs/common';
import { OnIntegrationEvent } from '@shared/application/events';
import { ContactRequestSubmittedEvent } from '@contact-us/public-api';
import { EmailTemplate } from '@notifications/domain/value-objects/email-template.vo';
import { EmailSender } from '../ports/outbound/email.sender';

@Injectable()
export class ContactRequestNotificationsHandler {
  constructor(private readonly emailSender: EmailSender) {}

  @OnIntegrationEvent(ContactRequestSubmittedEvent)
  async onContactRequestSubmitted(
    event: ContactRequestSubmittedEvent,
  ): Promise<void> {
    await Promise.all([
      this.emailSender.send({
        recipient: event.email,
        subject: 'Melvan - Solicitud de contacto',
        templateId: EmailTemplate.USER_CONTACT_US,
        body: { username: event.email },
      }),
      this.emailSender.send({
        recipient: event.email,
        subject: 'Melvan - Solicitud de contacto',
        templateId: EmailTemplate.MELVAN_CONTACT_US,
        body: {
          name: event.name,
          lastname: event.lastname,
          country: event.countryName,
          phone: event.phone,
          email: event.email,
          message: event.message,
        },
      }),
    ]);
  }
}
