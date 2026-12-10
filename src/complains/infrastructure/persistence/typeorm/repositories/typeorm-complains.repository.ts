import { Injectable } from '@nestjs/common';
import {
  PageRequest,
  PaginatedResult,
  toPaginatedResult,
} from '@shared/application/pagination';
import { TypeOrmTransactionContext } from '@shared/infrastructure/persistence/typeorm/transaction-context';
import { ComplainsRepository } from '@complains/application/ports/outbound/complains.repository';
import { Complains } from '@complains/domain/entities/complains';
import { ComplainsEntity } from '../entities/complains.entity';
import { ComplainsMapper } from '../mappers/complains.mapper';

@Injectable()
export class TypeOrmComplainsRepository implements ComplainsRepository {
  constructor(private readonly transactionContext: TypeOrmTransactionContext) {}

  /** Joins the transaction opened by the UnitOfWork, if any. */
  private get repository() {
    return this.transactionContext.getRepository(ComplainsEntity);
  }

  async save(complaint: Complains): Promise<Complains> {
    const saved = await this.repository.save(
      ComplainsMapper.toPersistence(complaint),
    );
    return ComplainsMapper.toDomain(saved);
  }

  async findById(id: number): Promise<Complains | null> {
    const entity = await this.repository.findOne({
      where: { id },
      withDeleted: true,
    });
    return entity ? ComplainsMapper.toDomain(entity) : null;
  }

  async findAllPaginated({
    page,
    limit,
  }: PageRequest): Promise<PaginatedResult<Complains>> {
    const [entities, total] = await this.repository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });

    return toPaginatedResult({
      data: entities.map(ComplainsMapper.toDomain),
      total,
      page,
      limit,
    });
  }

  async delete(id: number): Promise<void> {
    await this.repository.softDelete({ id });
  }
}
