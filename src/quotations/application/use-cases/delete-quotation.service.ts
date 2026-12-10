import { Injectable } from '@nestjs/common';
import { DeleteQuotationUseCase } from '../ports/inbound/delete-quotation.use-case';
import { QuotationsRepository } from '../ports/outbound/quotations.repository';

@Injectable()
export class DeleteQuotationService implements DeleteQuotationUseCase {
  constructor(private readonly quotationsRepository: QuotationsRepository) {}

  execute(id: number, deletedBy: number): Promise<void> {
    return this.quotationsRepository.delete(id, deletedBy);
  }
}
