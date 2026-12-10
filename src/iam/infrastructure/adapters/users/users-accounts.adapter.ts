import { Injectable } from '@nestjs/common';
import { UsersApi } from '@users/public-api';
import {
  Account,
  RegisterAccount,
  UserAccounts,
} from '@iam/application/ports/outbound/user-accounts.port';

/** Adapts the Users public API to the IAM module's own port. */
@Injectable()
export class UsersAccountsAdapter implements UserAccounts {
  constructor(private readonly users: UsersApi) {}

  findById(id: number): Promise<Account | null> {
    return this.users.findById(id);
  }

  findByEmail(email: string): Promise<Account | null> {
    return this.users.findByEmail(email);
  }

  verifyCredentials(email: string, password: string): Promise<Account | null> {
    return this.users.verifyCredentials(email, password);
  }

  register(account: RegisterAccount): Promise<{ id: number }> {
    return this.users.register(account);
  }

  changePassword(accountId: number, newPassword: string): Promise<void> {
    return this.users.changePassword(accountId, newPassword);
  }
}
