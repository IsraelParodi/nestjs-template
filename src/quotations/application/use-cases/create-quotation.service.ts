import { Injectable } from '@nestjs/common';
import { userReference } from '@shared/domain/user-reference';
import { Quotations } from '@quotations/domain/entities/quotation';
import { CreateQuotationCommand } from '../commands/quotation.commands';
import { CreateQuotationUseCase } from '../ports/inbound/create-quotation.use-case';
import { QuotationsRepository } from '../ports/outbound/quotations.repository';
import { QuotationView } from '../read-models/quotation-view';
import { QuotationReferencesValidator } from '../services/quotation-references.validator';

@Injectable()
export class CreateQuotationService implements CreateQuotationUseCase {
  constructor(
    private readonly quotationsRepository: QuotationsRepository,
    private readonly referencesValidator: QuotationReferencesValidator,
  ) {}

  async execute(command: CreateQuotationCommand): Promise<QuotationView> {
    const country = await this.referencesValidator.validate(command);

    const { createdBy, ...data } = command;
    const quotation = Object.assign(new Quotations(), data);
    quotation.createdBy = userReference(createdBy);

    const saved = await this.quotationsRepository.save(quotation);
    return { quotation: saved, country };
  }
}
