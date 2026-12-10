import { PaginatedResult } from '@shared/application/pagination';
import { Quotations } from '@quotations/domain/entities/quotation';
import { ListQuotationsQuery } from '../../commands/quotation.commands';

export abstract class QuotationsRepository {
  abstract findById(id: number): Promise<Quotations | null>;
  abstract findAllPaginated(
    query: ListQuotationsQuery,
  ): Promise<PaginatedResult<Quotations>>;
  abstract save(quotation: Quotations): Promise<Quotations>;
  abstract delete(id: number, deletedBy?: number): Promise<void>;
  abstract deleteMany(ids: number[], deletedBy?: number): Promise<void>;
}
