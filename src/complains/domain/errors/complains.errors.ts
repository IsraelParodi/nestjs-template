import { NotFoundError, ValidationError } from '@shared/domain/errors';

export class ComplaintNotFoundError extends NotFoundError {
  constructor(id: number) {
    super(`Complains with ID ${id} not found`);
  }
}

export class UnknownCatalogValueError extends ValidationError {
  constructor(catalog: string, valueId: number) {
    super(
      `Don't exist a LOV Detail with id: ${valueId} in LOV with key: ${catalog}`,
    );
  }
}

export class ComplainerCountryNotFoundError extends ValidationError {
  constructor(countryId: number) {
    super(`Country with ID ${countryId} not found`);
  }
}

export class ComplainerStateNotFoundError extends ValidationError {
  constructor(stateId: number) {
    super(`State with ID ${stateId} not found`);
  }
}
