import { ConflictError } from '@shared/domain/errors';

export class UserAlreadyExistsError extends ConflictError {
  constructor(message = 'User already exists') {
    super(message);
  }
}
