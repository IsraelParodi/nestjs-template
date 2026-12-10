import { Injectable } from '@nestjs/common';
import { UsersApi } from '@users/public-api';
import { UserDirectory } from '@lov/application/ports/outbound/user-directory.port';

/** Adapts the Users public API to the LOV module's own port. */
@Injectable()
export class UsersDirectoryAdapter implements UserDirectory {
  constructor(private readonly users: UsersApi) {}

  exists(userId: number): Promise<boolean> {
    return this.users.exists(userId);
  }
}
