import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Account } from '../ports/outbound/user-accounts.port';
import { TokenSigner } from '../ports/outbound/token-signer.port';
import { RefreshTokenIdsStorage } from './refresh-token-ids.storage';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthTokensService {
  constructor(
    private readonly tokenSigner: TokenSigner,
    private readonly refreshTokenIdsStorage: RefreshTokenIdsStorage,
  ) {}

  async generateTokens(account: Account): Promise<AuthTokens> {
    const refreshTokenId = randomUUID();

    const [accessToken, refreshToken] = await Promise.all([
      this.tokenSigner.signAccessToken({
        sub: account.id,
        email: account.email,
        role: account.role,
      }),
      this.tokenSigner.signRefreshToken({ sub: account.id, refreshTokenId }),
    ]);

    await this.refreshTokenIdsStorage.insert(account.id, refreshTokenId);

    return { accessToken, refreshToken };
  }
}
