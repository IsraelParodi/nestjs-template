/**
 * An integration event is a fact that a module publishes so that other modules
 * can react to it without the publisher knowing who is listening.
 *
 * Event classes belong to the *publishing* module and are exported through its
 * `public-api`. Consumers import the class only to subscribe to it.
 */
export abstract class IntegrationEvent {
  readonly occurredAt: Date = new Date();
}

export type IntegrationEventClass<
  E extends IntegrationEvent = IntegrationEvent,
> = abstract new (...args: any[]) => E;
