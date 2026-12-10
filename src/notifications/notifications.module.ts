import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthNotificationsHandler } from './application/event-handlers/auth-notifications.handler';
import { ComplaintNotificationsHandler } from './application/event-handlers/complaint-notifications.handler';
import { ContactRequestNotificationsHandler } from './application/event-handlers/contact-request-notifications.handler';
import { UserNotificationsHandler } from './application/event-handlers/user-notifications.handler';
import { EmailSender } from './application/ports/outbound/email.sender';
import { SmsSender } from './application/ports/outbound/sms.sender';
import { SendgridEmailSender } from './infrastructure/adapters/email/sendgrid-email.sender';
import { TwilioSmsSender } from './infrastructure/adapters/sms/twilio-sms.sender';
import sendgridConfig from './infrastructure/config/sendgrid.config';
import twilioConfig from './infrastructure/config/twilio.config';

/**
 * Purely reactive module: it subscribes to integration events published by
 * other modules and exports nothing, so no module depends on it.
 */
@Module({
  imports: [
    ConfigModule.forFeature(sendgridConfig),
    ConfigModule.forFeature(twilioConfig),
  ],
  providers: [
    // Driving adapters (event subscribers)
    UserNotificationsHandler,
    AuthNotificationsHandler,
    ContactRequestNotificationsHandler,
    ComplaintNotificationsHandler,
    // Outbound ports (driven adapters)
    { provide: EmailSender, useClass: SendgridEmailSender },
    { provide: SmsSender, useClass: TwilioSmsSender },
  ],
})
export class NotificationsModule {}
