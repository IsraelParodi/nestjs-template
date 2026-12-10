import { RegisterUserDto, UserAccountDto } from './users.dto';

/**
 * Public contract of the Users module. Other modules depend on this
 * abstraction (injected by its class token), never on users internals.
 */
export abstract class UsersApi {
  abstract exists(userId: number): Promise<boolean>;
  abstract findById(userId: number): Promise<UserAccountDto | null>;
  abstract findByEmail(email: string): Promise<UserAccountDto | null>;

  /** Returns the account when the credentials are valid, otherwise `null`. */
  abstract verifyCredentials(
    email: string,
    password: string,
  ): Promise<UserAccountDto | null>;

  abstract register(command: RegisterUserDto): Promise<{ id: number }>;
  abstract changePassword(userId: number, newPassword: string): Promise<void>;
}
