import { Injectable } from '@nestjs/common';
import { OnIntegrationEvent } from '@shared/application/events';
import { ComplaintFiledEvent } from '@complains/public-api';
import { EmailTemplate } from '@notifications/domain/value-objects/email-template.vo';
import { EmailSender } from '../ports/outbound/email.sender';

@Injectable()
export class ComplaintNotificationsHandler {
  constructor(private readonly emailSender: EmailSender) {}

  @OnIntegrationEvent(ComplaintFiledEvent)
  async onComplaintFiled({ complaint }: ComplaintFiledEvent): Promise<void> {
    await Promise.all([
      this.emailSender.send({
        recipient: complaint.complainerEmail,
        subject: 'Melvan - Reclamo enviado',
        templateId: EmailTemplate.USER_COMPLAIN,
        body: {},
      }),
      this.emailSender.send({
        recipient: complaint.complainerEmail,
        subject: 'Melvan - Nuevo reclamo',
        templateId: EmailTemplate.MELVAN_COMPLAIN,
        body: {
          nationalTaxpayerRegistry: complaint.nationalTaxpayerRegistry,
          companyName: complaint.companyName,
          documentNumber: complaint.documentNumber,
          name: complaint.complainerName,
          address: complaint.complainerAddress,
          state: complaint.complainerStateName,
          country: complaint.complainerCountryName,
          phone: complaint.complainerPhone,
          email: complaint.complainerEmail,
          serviceType: complaint.serviceType,
          amount: complaint.amountComplained,
          description: complaint.description,
          complainType: complaint.type,
          detail: complaint.detail,
          request: complaint.request,
        },
      }),
    ]);
  }
}
