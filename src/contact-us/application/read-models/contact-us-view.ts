import { ContactUs } from '@contact-us/domain/entities/contact-us';
import { CountrySummary } from '../ports/outbound/country-catalog.port';

export interface ContactUsView {
  contactUs: ContactUs;
  country: CountrySummary | null;
}
