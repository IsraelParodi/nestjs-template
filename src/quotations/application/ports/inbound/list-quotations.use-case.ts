import { PaginatedResult } from '@shared/application/pagination';
import { ListQuotationsQuery } from '@quotations/application/commands/quotation.commands';
import { QuotationView } from '@quotations/application/read-models/quotation-view';

export abstract class ListQuotationUseCase {
  abstract execute(
    query: ListQuotationsQuery,
  ): Promise<PaginatedResult<QuotationView>>;
}
