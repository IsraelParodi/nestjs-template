import { Injectable } from '@nestjs/common';
import { CountryDto, LocalitiesApi } from '@localities/public-api';
import {
  CountryCatalog,
  CountrySummary,
} from '@contact-us/application/ports/outbound/country-catalog.port';

/** Adapts the Localities public API to the Contact-us module's own port. */
@Injectable()
export class LocalitiesCountryCatalogAdapter implements CountryCatalog {
  constructor(private readonly localities: LocalitiesApi) {}

  async findById(id: number): Promise<CountrySummary | null> {
    const country = await this.localities.findCountryById(id);
    return country ? toSummary(country) : null;
  }

  async findByIds(ids: number[]): Promise<CountrySummary[]> {
    const countries = await this.localities.findCountriesByIds(ids);
    return countries.map(toSummary);
  }
}

const toSummary = (country: CountryDto): CountrySummary => ({
  id: country.id,
  name: country.name,
  currency: country.currency,
  phoneCode: country.phoneCode,
  emoji: country.emoji,
});
