import { Injectable } from '@nestjs/common';
import { Quotations } from '@quotations/domain/entities/quotation';
import { CountryCatalog } from '../ports/outbound/country-catalog.port';
import { QuotationView } from './quotation-view';

@Injectable()
export class QuotationViewAssembler {
  constructor(private readonly countryCatalog: CountryCatalog) {}

  async toView(quotation: Quotations): Promise<QuotationView> {
    const [view] = await this.toViews([quotation]);
    return view;
  }

  /** Batches the country lookups to avoid N+1 calls. */
  async toViews(quotations: Quotations[]): Promise<QuotationView[]> {
    const ids = [
      ...new Set(quotations.map((q) => q.countryId).filter(Boolean)),
    ];
    const countries = await this.countryCatalog.findByIds(ids);
    const byId = new Map(countries.map((c) => [c.id, c]));

    return quotations.map((quotation) => ({
      quotation,
      country: byId.get(quotation.countryId) ?? null,
    }));
  }
}
