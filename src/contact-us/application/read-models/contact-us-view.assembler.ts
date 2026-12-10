import { Injectable } from '@nestjs/common';
import { ContactUs } from '@contact-us/domain/entities/contact-us';
import { CountryCatalog } from '../ports/outbound/country-catalog.port';
import { ContactUsView } from './contact-us-view';

@Injectable()
export class ContactUsViewAssembler {
  constructor(private readonly countryCatalog: CountryCatalog) {}

  async toView(contactUs: ContactUs): Promise<ContactUsView> {
    const [view] = await this.toViews([contactUs]);
    return view;
  }

  /** Batches the country lookups to avoid N+1 calls. */
  async toViews(items: ContactUs[]): Promise<ContactUsView[]> {
    const ids = [...new Set(items.map((c) => c.countryId).filter(Boolean))];
    const countries = await this.countryCatalog.findByIds(ids);
    const byId = new Map(countries.map((c) => [c.id, c]));

    return items.map((contactUs) => ({
      contactUs,
      country: byId.get(contactUs.countryId) ?? null,
    }));
  }
}
