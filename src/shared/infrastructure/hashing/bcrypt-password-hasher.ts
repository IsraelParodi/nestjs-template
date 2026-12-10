import { Injectable } from '@nestjs/common';
import { compare, genSalt, hash } from 'bcrypt';
import { PasswordHasher } from '@shared/application/ports';

@Injectable()
export class BcryptPasswordHasher extends PasswordHasher {
  async hash(plain: string): Promise<string> {
    const salt = await genSalt();
    return hash(plain, salt);
  }

  compare(plain: string, hashed: string): Promise<boolean> {
    return compare(plain, hashed);
  }
}
