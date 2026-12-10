import { NotFoundError } from '@shared/domain/errors';

export class RoleNotFoundError extends NotFoundError {
  constructor(id: number) {
    super(`Role with id=${id} not found`);
  }
}
