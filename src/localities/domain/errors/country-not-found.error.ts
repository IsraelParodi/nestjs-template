import { NotFoundError } from '@shared/domain/errors';

export class CountryNotFoundError extends NotFoundError {
  constructor(id: number) {
    super(`Country with ID ${id} not found`);
  }
}
