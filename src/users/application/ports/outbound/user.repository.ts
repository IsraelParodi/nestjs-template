import { PaginatedResult } from '@shared/application/pagination';
import { User } from '@users/domain/entities/user';

export interface FindUsersFilters {
  name?: string;
  lastname?: string;
  roleId?: number;
}

export interface FindUsersOptions {
  page: number;
  limit: number;
  filters?: FindUsersFilters;
}

export abstract class UserRepository {
  abstract findById(id: number): Promise<User | null>;
  abstract findByEmail(email: string): Promise<User | null>;
  abstract exists(id: number): Promise<boolean>;
  abstract findAllPaginated(
    options: FindUsersOptions,
  ): Promise<PaginatedResult<User>>;
  /** @throws UserAlreadyExistsError when the e-mail is already taken. */
  abstract save(user: User): Promise<User>;
  abstract delete(userId: number): Promise<void>;
  abstract deleteMany(userIds: number[]): Promise<void>;
}
