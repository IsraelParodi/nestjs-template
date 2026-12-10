import { IntegrationEvent } from '@shared/application/events';

export class UserRegisteredEvent extends IntegrationEvent {
  constructor(
    readonly userId: number,
    readonly email: string,
    readonly phone: string | undefined,
    /**
     * Kept to preserve the current welcome e-mail, which includes the
     * password. Consider replacing it with a set-password link.
     */
    readonly initialPassword: string,
  ) {
    super();
  }
}
