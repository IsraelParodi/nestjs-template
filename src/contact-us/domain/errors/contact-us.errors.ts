import { NotFoundError, ValidationError } from '@shared/domain/errors';

export class ContactUsNotFoundError extends NotFoundError {
  constructor(id: number) {
    super(`ContactUs with ID ${id} not found`);
  }
}

export class ContactUsCountryNotFoundError extends ValidationError {
  constructor(countryId: number) {
    super(`Country with ID ${countryId} not found`);
  }
}
