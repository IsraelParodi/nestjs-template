import { IntegrationEvent, IntegrationEventClass } from './integration-event';

export const INTEGRATION_EVENT_HANDLERS = Symbol('INTEGRATION_EVENT_HANDLERS');

export interface IntegrationEventHandlerMetadata {
  event: IntegrationEventClass;
  methodName: string | symbol;
}

/**
 * Marks a method as a handler of an integration event. The infrastructure event
 * bus discovers these handlers at bootstrap; no framework import is needed here.
 */
export function OnIntegrationEvent<E extends IntegrationEvent>(
  event: IntegrationEventClass<E>,
): MethodDecorator {
  return (target, methodName) => {
    const handlers: IntegrationEventHandlerMetadata[] =
      Reflect.getMetadata(INTEGRATION_EVENT_HANDLERS, target.constructor) ?? [];

    Reflect.defineMetadata(
      INTEGRATION_EVENT_HANDLERS,
      [...handlers, { event, methodName }],
      target.constructor,
    );
  };
}
