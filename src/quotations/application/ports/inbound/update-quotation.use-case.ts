import { UpdateQuotationCommand } from '@quotations/application/commands/quotation.commands';
import { QuotationView } from '@quotations/application/read-models/quotation-view';

export abstract class UpdateQuotationUseCase {
  abstract execute(
    id: number,
    command: UpdateQuotationCommand,
  ): Promise<QuotationView>;
}
