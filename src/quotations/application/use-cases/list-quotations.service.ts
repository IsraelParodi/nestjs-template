import { Injectable } from '@nestjs/common';
import { PaginatedResult } from '@shared/application/pagination';
import { ListQuotationsQuery } from '../commands/quotation.commands';
import { ListQuotationUseCase } from '../ports/inbound/list-quotations.use-case';
import { QuotationsRepository } from '../ports/outbound/quotations.repository';
import { QuotationView } from '../read-models/quotation-view';
import { QuotationViewAssembler } from '../read-models/quotation-view.assembler';

@Injectable()
export class ListQuotationsService implements ListQuotationUseCase {
  constructor(
    private readonly quotationsRepository: QuotationsRepository,
    private readonly assembler: QuotationViewAssembler,
  ) {}

  async execute(
    query: ListQuotationsQuery,
  ): Promise<PaginatedResult<QuotationView>> {
    const result = await this.quotationsRepository.findAllPaginated(query);
    return { ...result, data: await this.assembler.toViews(result.data) };
  }
}
