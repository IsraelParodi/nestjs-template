import { Injectable } from '@nestjs/common';
import { FindOptionsWhere, In } from 'typeorm';
import {
  PaginatedResult,
  toPaginatedResult,
} from '@shared/application/pagination';
import { TypeOrmTransactionContext } from '@shared/infrastructure/persistence/typeorm/transaction-context';
import { ListQuotationsQuery } from '@quotations/application/commands/quotation.commands';
import { QuotationsRepository } from '@quotations/application/ports/outbound/quotations.repository';
import { Quotations } from '@quotations/domain/entities/quotation';
import { QuotationsEntity } from '../entities/quotations.entity';
import { QuotationsMapper } from '../mappers/quotations.mapper';

@Injectable()
export class TypeOrmQuotationsRepository implements QuotationsRepository {
  constructor(private readonly transactionContext: TypeOrmTransactionContext) {}

  /** Joins the transaction opened by the UnitOfWork, if any. */
  private get repository() {
    return this.transactionContext.getRepository(QuotationsEntity);
  }

  async save(quotation: Quotations): Promise<Quotations> {
    const saved = await this.repository.save(
      QuotationsMapper.toPersistence(quotation),
    );
    return QuotationsMapper.toDomain(saved);
  }

  async findById(id: number): Promise<Quotations | null> {
    const entity = await this.repository.findOne({
      where: { id },
      withDeleted: true,
    });
    return entity ? QuotationsMapper.toDomain(entity) : null;
  }

  async findAllPaginated({
    page,
    limit,
    name,
    lastname,
  }: ListQuotationsQuery): Promise<PaginatedResult<Quotations>> {
    const where: FindOptionsWhere<QuotationsEntity> = {};
    if (name) where.name = name;
    if (lastname) where.lastname = lastname;

    const [entities, total] = await this.repository.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });

    return toPaginatedResult({
      data: entities.map(QuotationsMapper.toDomain),
      total,
      page,
      limit,
    });
  }

  async delete(id: number, deletedBy?: number): Promise<void> {
    await this.repository.update({ id }, { deletedById: deletedBy });
    await this.repository.softDelete({ id });
  }

  async deleteMany(ids: number[], deletedBy?: number): Promise<void> {
    await this.repository.update({ id: In(ids) }, { deletedById: deletedBy });
    await this.repository.softDelete({ id: In(ids) });
  }
}
