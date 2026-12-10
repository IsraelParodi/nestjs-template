import { Quotations } from '@quotations/domain/entities/quotation';
import { CountrySummary } from '../ports/outbound/country-catalog.port';

export interface QuotationView {
  quotation: Quotations;
  country: CountrySummary | null;
}
