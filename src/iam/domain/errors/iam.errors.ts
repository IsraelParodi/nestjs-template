import {
  NotFoundError,
  UnauthorizedError,
  ValidationError,
} from '@shared/domain/errors';

export class InvalidCredentialsError extends UnauthorizedError {
  constructor() {
    super('Invalid credentials');
  }
}

/** A refresh token was presented but none is stored for the user. */
export class RefreshTokenRevokedError extends UnauthorizedError {
  constructor() {
    super('Access denied');
  }
}

export class InvalidResetTokenError extends ValidationError {
  constructor() {
    super('Invalid or expired token');
  }
}

export class AccountNotFoundByEmailError extends NotFoundError {
  constructor() {
    super('User not found by email', 'USER_NOT_FOUND');
  }
}
