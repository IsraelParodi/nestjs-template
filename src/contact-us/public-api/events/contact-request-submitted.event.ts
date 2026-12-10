import { IntegrationEvent } from '@shared/application/events';

export class ContactRequestSubmittedEvent extends IntegrationEvent {
  constructor(
    readonly contactRequestId: number,
    readonly email: string,
    readonly name: string,
    readonly lastname: string,
    readonly countryName: string | undefined,
    readonly phone: string,
    readonly message: string,
  ) {
    super();
  }
}
