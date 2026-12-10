import { NotFoundError } from '@shared/domain/errors';

export class StateNotFoundError extends NotFoundError {
  constructor(id: number) {
    super(`State with ID ${id} not found`);
  }
}
