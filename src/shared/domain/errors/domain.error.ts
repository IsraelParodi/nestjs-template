/**
 * Base class for every error raised by domain or application code.
 *
 * Inner layers never throw framework (HTTP) exceptions. Instead they throw one
 * of these typed errors, and the presentation layer translates the `kind` into
 * a transport-specific response (see GlobalExceptionFilter).
 */
export type ErrorKind =
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'VALIDATION'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'UNEXPECTED';

export abstract class DomainError extends Error {
  abstract readonly kind: ErrorKind;

  /** Optional machine-readable code (e.g. `USER_NOT_FOUND`). */
  readonly code?: string;

  protected constructor(message: string, code?: string) {
    super(message);
    this.name = new.target.name;
    this.code = code;
  }
}

export class NotFoundError extends DomainError {
  readonly kind = 'NOT_FOUND' as const;

  constructor(message: string, code?: string) {
    super(message, code);
  }
}

export class ConflictError extends DomainError {
  readonly kind = 'CONFLICT' as const;

  constructor(message: string, code?: string) {
    super(message, code);
  }
}

export class ValidationError extends DomainError {
  readonly kind = 'VALIDATION' as const;

  constructor(message: string, code?: string) {
    super(message, code);
  }
}

export class UnauthorizedError extends DomainError {
  readonly kind = 'UNAUTHORIZED' as const;

  constructor(message = 'Unauthorized', code?: string) {
    super(message, code);
  }
}

export class ForbiddenError extends DomainError {
  readonly kind = 'FORBIDDEN' as const;

  constructor(message = 'Forbidden', code?: string) {
    super(message, code);
  }
}

/** A dependency outside the process (email provider, SMS gateway...) failed. */
export class ExternalServiceError extends DomainError {
  readonly kind = 'UNEXPECTED' as const;

  constructor(message: string, code?: string) {
    super(message, code);
  }
}
