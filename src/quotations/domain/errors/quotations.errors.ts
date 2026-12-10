import { NotFoundError, ValidationError } from '@shared/domain/errors';

export class QuotationNotFoundError extends NotFoundError {
  constructor(id: number) {
    super(`Quotations with ID ${id} not found`);
  }
}

export class UnknownCatalogValueError extends ValidationError {
  constructor(catalog: string, name: string) {
    super(
      `Don't exist a LOV Detail with name: ${name} in LOV with key: ${catalog}`,
    );
  }
}

export class QuotationCountryNotFoundError extends ValidationError {
  constructor(countryId: number) {
    super(`Country with ID ${countryId} not found`);
  }
}
