import { Injectable } from '@nestjs/common';
import {
  QuotationCountryNotFoundError,
  UnknownCatalogValueError,
} from '@quotations/domain/errors/quotations.errors';
import { QuotationData } from '../commands/quotation.commands';
import { Catalog } from '../ports/outbound/catalog.port';
import {
  CountryCatalog,
  CountrySummary,
} from '../ports/outbound/country-catalog.port';

const CATALOG_FIELDS = {
  userType: 'user_type',
  documentType: 'document_type',
  industryType: 'industry_type',
  transportType: 'transport_type',
} as const;

/** Checks that the values referenced by a quotation exist in other modules. */
@Injectable()
export class QuotationReferencesValidator {
  constructor(
    private readonly catalog: Catalog,
    private readonly countryCatalog: CountryCatalog,
  ) {}

  /** Validates only the fields present; returns the country if one was given. */
  async validate(data: Partial<QuotationData>): Promise<CountrySummary | null> {
    const [country] = await Promise.all([
      data.countryId ? this.findCountry(data.countryId) : null,
      ...Object.entries(CATALOG_FIELDS).map(([field, catalog]) =>
        this.assertInCatalog(catalog, data[field as keyof QuotationData]),
      ),
    ]);
    return country;
  }

  private async findCountry(countryId: number): Promise<CountrySummary> {
    const country = await this.countryCatalog.findById(countryId);
    if (!country) throw new QuotationCountryNotFoundError(countryId);
    return country;
  }

  private async assertInCatalog(catalog: string, value: unknown) {
    if (typeof value !== 'string' || !value) return;
    if (!(await this.catalog.hasValue(catalog, value))) {
      throw new UnknownCatalogValueError(catalog, value);
    }
  }
}
