import { NotFoundError } from '@shared/domain/errors';

export class UserNotFoundError extends NotFoundError {
  static withId(id: number): UserNotFoundError {
    return new UserNotFoundError(`User with id=${id} not found`);
  }

  static generic(): UserNotFoundError {
    return new UserNotFoundError('User not found', 'USER_NOT_FOUND');
  }

  private constructor(message: string, code?: string) {
    super(message, code);
  }
}
