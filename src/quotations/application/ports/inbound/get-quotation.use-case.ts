import { QuotationView } from '@quotations/application/read-models/quotation-view';

export abstract class GetQuotationUseCase {
  abstract execute(id: number): Promise<QuotationView>;
}
