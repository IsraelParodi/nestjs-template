import { IntegrationEvent } from '@shared/application/events';

export class PasswordResetRequestedEvent extends IntegrationEvent {
  constructor(
    readonly email: string,
    readonly resetLink: string,
  ) {
    super();
  }
}
