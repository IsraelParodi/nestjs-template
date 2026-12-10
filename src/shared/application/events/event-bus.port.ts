import { IntegrationEvent } from './integration-event';

export abstract class EventBus {
  abstract publish(event: IntegrationEvent): Promise<void>;
  abstract publishAll(events: IntegrationEvent[]): Promise<void>;
}
