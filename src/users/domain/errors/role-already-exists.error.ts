import { ValidationError } from '@shared/domain/errors';

export class RoleAlreadyExistsError extends ValidationError {
  constructor() {
    super('The Role already exists');
  }
}
