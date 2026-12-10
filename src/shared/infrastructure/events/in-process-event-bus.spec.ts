import { Injectable } from '@nestjs/common';
import { DiscoveryService } from '@nestjs/core';
import {
  IntegrationEvent,
  OnIntegrationEvent,
} from '@shared/application/events';
import { mockOf } from '@test/unit/mock';
import { InProcessEventBus } from './in-process-event-bus';

class SomethingHappened extends IntegrationEvent {
  constructor(readonly value: number) {
    super();
  }
}
class NobodyListens extends IntegrationEvent {}

@Injectable()
class Listener {
  received: number[] = [];

  @OnIntegrationEvent(SomethingHappened)
  onSomething(event: SomethingHappened) {
    this.received.push(event.value);
  }
}

describe('InProcessEventBus', () => {
  const listener = new Listener();
  const discovery = mockOf<DiscoveryService>();
  discovery.getProviders.mockReturnValue([
    { instance: listener },
    { instance: null },
    { instance: 'not-an-object' },
    { instance: {} },
  ] as any);
  const bus = new InProcessEventBus(discovery);
  bus.onApplicationBootstrap();

  it('delivers events in order to their subscribers', async () => {
    await bus.publishAll([new SomethingHappened(1), new SomethingHappened(2)]);
    expect(listener.received).toEqual([1, 2]);
  });

  it('ignores events nobody subscribed to', async () => {
    await expect(bus.publish(new NobodyListens())).resolves.toBeUndefined();
  });
});
