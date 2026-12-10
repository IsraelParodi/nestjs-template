import { CreateQuotationCommand } from '@quotations/application/commands/quotation.commands';
import { QuotationView } from '@quotations/application/read-models/quotation-view';

export abstract class CreateQuotationUseCase {
  abstract execute(command: CreateQuotationCommand): Promise<QuotationView>;
}
