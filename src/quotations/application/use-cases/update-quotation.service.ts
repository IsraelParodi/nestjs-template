import { Injectable } from '@nestjs/common';
import { userReference } from '@shared/domain/user-reference';
import { QuotationNotFoundError } from '@quotations/domain/errors/quotations.errors';
import { UpdateQuotationCommand } from '../commands/quotation.commands';
import { UpdateQuotationUseCase } from '../ports/inbound/update-quotation.use-case';
import { QuotationsRepository } from '../ports/outbound/quotations.repository';
import { QuotationView } from '../read-models/quotation-view';
import { QuotationViewAssembler } from '../read-models/quotation-view.assembler';
import { QuotationReferencesValidator } from '../services/quotation-references.validator';

@Injectable()
export class UpdateQuotationsService implements UpdateQuotationUseCase {
  constructor(
    private readonly quotationsRepository: QuotationsRepository,
    private readonly referencesValidator: QuotationReferencesValidator,
    private readonly assembler: QuotationViewAssembler,
  ) {}

  async execute(
    id: number,
    command: UpdateQuotationCommand,
  ): Promise<QuotationView> {
    const quotation = await this.quotationsRepository.findById(id);
    if (!quotation) throw new QuotationNotFoundError(id);

    await this.referencesValidator.validate(command);

    const { updatedBy, ...changes } = command;
    Object.assign(quotation, changes);
    quotation.updatedBy = userReference(updatedBy);
    quotation.enforceTransportRules();

    const saved = await this.quotationsRepository.save(quotation);
    return this.assembler.toView(saved);
  }
}
