import { Injectable } from '@nestjs/common';
import { UnauthorizedError } from '@shared/domain/errors';
import { RefreshTokenRevokedError } from '@iam/domain/errors/iam.errors';
import { RefreshTokenCommand } from '../../commands/authentication/refresh-token.command';
import { RefreshTokenUseCase } from '../../ports/inbound/authentication/refresh-token.use-case';
import { TokenSigner } from '../../ports/outbound/token-signer.port';
import { UserAccounts } from '../../ports/outbound/user-accounts.port';
import {
  AuthTokens,
  AuthTokensService,
} from '../../services/auth-tokens.service';
import { RefreshTokenIdsStorage } from '../../services/refresh-token-ids.storage';

@Injectable()
export class RefreshTokenService implements RefreshTokenUseCase {
  constructor(
    private readonly userAccounts: UserAccounts,
    private readonly tokenSigner: TokenSigner,
    private readonly refreshTokenIdsStorage: RefreshTokenIdsStorage,
    private readonly authTokensService: AuthTokensService,
  ) {}

  async execute({ refreshToken }: RefreshTokenCommand): Promise<AuthTokens> {
    try {
      const { sub, refreshTokenId } =
        await this.tokenSigner.verifyRefreshToken(refreshToken);

      const isValid = await this.refreshTokenIdsStorage.validate(
        sub,
        refreshTokenId,
      );
      if (!isValid) throw new UnauthorizedError();

      const account = await this.userAccounts.findById(sub);
      if (!account) throw new UnauthorizedError();

      await this.refreshTokenIdsStorage.invalidate(account.id);

      return await this.authTokensService.generateTokens(account);
    } catch (error) {
      if (error instanceof RefreshTokenRevokedError) throw error;
      throw new UnauthorizedError();
    }
  }
}
