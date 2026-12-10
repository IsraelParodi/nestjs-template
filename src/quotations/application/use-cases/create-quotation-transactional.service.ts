import { Injectable } from '@nestjs/common';
import { UnitOfWork } from '@shared/application/ports';
import { CreateQuotationCommand } from '../commands/quotation.commands';
import { CreateQuotationTransactionalUseCase } from '../ports/inbound/create-quotation-transactional.use-case';
import { CreateQuotationUseCase } from '../ports/inbound/create-quotation.use-case';
import { QuotationView } from '../read-models/quotation-view';

/**
 * Decorates the create use case with a transaction boundary. The inner use
 * case is unaware of it: repositories join the transaction transparently.
 */
@Injectable()
export class CreateQuotationTransactionalService
  implements CreateQuotationTransactionalUseCase
{
  constructor(
    private readonly createQuotation: CreateQuotationUseCase,
    private readonly unitOfWork: UnitOfWork,
  ) {}

  execute(command: CreateQuotationCommand): Promise<QuotationView> {
    return this.unitOfWork.runInTransaction(() =>
      this.createQuotation.execute(command),
    );
  }
}
