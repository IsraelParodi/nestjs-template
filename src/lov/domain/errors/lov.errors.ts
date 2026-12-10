import { NotFoundError, ValidationError } from '@shared/domain/errors';

export class LovNotFoundError extends NotFoundError {
  static withKey(key: string): LovNotFoundError {
    return new LovNotFoundError(`LOV with key=${key} not found`);
  }

  static withId(id: number): LovNotFoundError {
    return new LovNotFoundError(`LOV with id=${id} not found`);
  }

  private constructor(message: string) {
    super(message);
  }
}

export class LovDetailNotFoundError extends NotFoundError {
  constructor(id: number) {
    super(`LOV detail with id=${id} not found`);
  }
}

export class LovAlreadyExistsError extends ValidationError {
  constructor() {
    super('The LOV already exists');
  }
}

export class LovCreatorNotFoundError extends ValidationError {
  constructor() {
    super('The User does not exists');
  }
}
