import { ValidationError } from '@shared/domain/errors';

export class UserCountryNotFoundError extends ValidationError {
  constructor(countryId: number) {
    super(`Country with ID ${countryId} not found`);
  }
}
