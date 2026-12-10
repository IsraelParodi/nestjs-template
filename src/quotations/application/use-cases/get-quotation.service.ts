import { Injectable } from '@nestjs/common';
import { QuotationNotFoundError } from '@quotations/domain/errors/quotations.errors';
import { GetQuotationUseCase } from '../ports/inbound/get-quotation.use-case';
import { QuotationsRepository } from '../ports/outbound/quotations.repository';
import { QuotationView } from '../read-models/quotation-view';
import { QuotationViewAssembler } from '../read-models/quotation-view.assembler';

@Injectable()
export class GetQuotationService implements GetQuotationUseCase {
  constructor(
    private readonly quotationsRepository: QuotationsRepository,
    private readonly assembler: QuotationViewAssembler,
  ) {}

  async execute(id: number): Promise<QuotationView> {
    const quotation = await this.quotationsRepository.findById(id);
    if (!quotation) throw new QuotationNotFoundError(id);

    return this.assembler.toView(quotation);
  }
}
