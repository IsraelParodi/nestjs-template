import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { DiscoveryService } from '@nestjs/core';
import {
  EventBus,
  INTEGRATION_EVENT_HANDLERS,
  IntegrationEvent,
  IntegrationEventClass,
  IntegrationEventHandlerMetadata,
} from '@shared/application/events';

type Handler = (event: IntegrationEvent) => Promise<void> | void;

/**
 * In-process, synchronous event bus.
 *
 * `publish` awaits every handler and propagates the first failure, which keeps
 * the current behaviour (a failed notification fails the request). To make
 * delivery asynchronous or durable (outbox, message broker), replace this
 * adapter; publishers and handlers do not change.
 */
@Injectable()
export class InProcessEventBus
  extends EventBus
  implements OnApplicationBootstrap
{
  private readonly logger = new Logger(InProcessEventBus.name);
  private readonly handlers = new Map<IntegrationEventClass, Handler[]>();

  constructor(private readonly discovery: DiscoveryService) {
    super();
  }

  onApplicationBootstrap(): void {
    for (const wrapper of this.discovery.getProviders()) {
      const instance = wrapper.instance;
      if (!instance || typeof instance !== 'object') continue;

      const metadata: IntegrationEventHandlerMetadata[] | undefined =
        Reflect.getMetadata(INTEGRATION_EVENT_HANDLERS, instance.constructor);
      if (!metadata) continue;

      for (const { event, methodName } of metadata) {
        const handler: Handler = (e) => instance[methodName](e);
        this.handlers.set(event, [
          ...(this.handlers.get(event) ?? []),
          handler,
        ]);
        this.logger.debug(
          `${instance.constructor.name}.${String(methodName)} subscribed to ${event.name}`,
        );
      }
    }
  }

  async publish(event: IntegrationEvent): Promise<void> {
    const handlers =
      this.handlers.get(event.constructor as IntegrationEventClass) ?? [];

    await Promise.all(handlers.map((handle) => handle(event)));
  }

  async publishAll(events: IntegrationEvent[]): Promise<void> {
    for (const event of events) {
      await this.publish(event);
    }
  }
}
