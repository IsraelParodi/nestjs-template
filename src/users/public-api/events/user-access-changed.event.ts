import { IntegrationEvent } from '@shared/application/events';

/** The e-mail or password used to sign in has changed. */
export class UserAccessChangedEvent extends IntegrationEvent {
  constructor(
    readonly userId: number,
    readonly email: string,
  ) {
    super();
  }
}
