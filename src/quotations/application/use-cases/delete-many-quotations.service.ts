import { Injectable } from '@nestjs/common';
import { DeleteManyQuotationsUseCase } from '../ports/inbound/delete-many-quotations.use-case';
import { QuotationsRepository } from '../ports/outbound/quotations.repository';

@Injectable()
export class DeleteManyQuotationService implements DeleteManyQuotationsUseCase {
  constructor(private readonly quotationsRepository: QuotationsRepository) {}

  execute(ids: number[], deletedBy: number): Promise<void> {
    return this.quotationsRepository.deleteMany(ids, deletedBy);
  }
}
