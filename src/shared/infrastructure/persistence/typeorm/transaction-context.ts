import { Injectable } from '@nestjs/common';
import { AsyncLocalStorage } from 'node:async_hooks';
import {
  DataSource,
  EntityManager,
  EntityTarget,
  ObjectLiteral,
  Repository,
} from 'typeorm';

/**
 * Holds the EntityManager of the transaction in progress (if any) for the
 * current async call chain. Repositories ask it for their TypeORM repository so
 * they transparently join a transaction opened by the UnitOfWork.
 */
@Injectable()
export class TypeOrmTransactionContext {
  private readonly storage = new AsyncLocalStorage<EntityManager>();

  constructor(private readonly dataSource: DataSource) {}

  run<T>(manager: EntityManager, work: () => Promise<T>): Promise<T> {
    return this.storage.run(manager, work);
  }

  get manager(): EntityManager {
    return this.storage.getStore() ?? this.dataSource.manager;
  }

  getRepository<E extends ObjectLiteral>(
    entity: EntityTarget<E>,
  ): Repository<E> {
    return this.manager.getRepository(entity);
  }
}
