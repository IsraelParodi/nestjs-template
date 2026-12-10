import { EventBus } from '@shared/application/events';
import { UnauthorizedError } from '@shared/domain/errors';
import { mockOf } from '@test/unit/mock';
import { ResetPassword } from '@iam/domain/entities/reset-password';
import { InvalidResetTokenError } from '@iam/domain/errors/iam.errors';
import { IamSettings } from '../../ports/outbound/iam-settings.port';
import { ResetPasswordRepository } from '../../ports/outbound/reset-password.repository';
import { TokenSigner } from '../../ports/outbound/token-signer.port';
import { UserAccounts } from '../../ports/outbound/user-accounts.port';
import { AuthTokensService } from '../../services/auth-tokens.service';
import { RefreshTokenIdsStorage } from '../../services/refresh-token-ids.storage';
import { ForgotPasswordService } from './forgot-password.service';
import { RefreshTokenService } from './refresh-token.service';
import { ResetPasswordService } from './reset-password.service';

const account = {
  id: 1,
  email: 'user@example.com',
  role: { id: 2, name: 'customer' },
};

describe('ForgotPasswordService', () => {
  it('does not expose the reset token in production-like environments', async () => {
    const userAccounts = mockOf<UserAccounts>();
    userAccounts.findByEmail.mockResolvedValue(account);
    const repository = mockOf<ResetPasswordRepository>();
    repository.findByEmail.mockResolvedValue(null);
    const eventBus = mockOf<EventBus>();
    const settings = mockOf<IamSettings>({
      passwordResetUrl: 'https://bo/reset',
      exposeResetToken: false,
    });

    const service = new ForgotPasswordService(
      userAccounts,
      repository,
      settings,
      eventBus,
    );

    await expect(
      service.execute({ email: 'user@example.com' }),
    ).resolves.toBeUndefined();
    expect(repository.save).toHaveBeenCalledWith(
      expect.objectContaining({ email: 'user@example.com' }),
    );
    expect(eventBus.publish).toHaveBeenCalled();
  });
});

describe('RefreshTokenService', () => {
  it('rejects a valid token whose account no longer exists', async () => {
    const tokenSigner = mockOf<TokenSigner>();
    tokenSigner.verifyRefreshToken.mockResolvedValue({
      sub: 1,
      refreshTokenId: 'abc',
    });
    const storage = mockOf<RefreshTokenIdsStorage>();
    storage.validate.mockResolvedValue(true);
    const userAccounts = mockOf<UserAccounts>();
    userAccounts.findById.mockResolvedValue(null);

    const service = new RefreshTokenService(
      userAccounts,
      tokenSigner,
      storage,
      mockOf<AuthTokensService>(),
    );

    await expect(
      service.execute({ refreshToken: 'token' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    expect(storage.invalidate).not.toHaveBeenCalled();
  });
});

describe('ResetPasswordService', () => {
  it('rejects a token whose account no longer exists', async () => {
    const repository = mockOf<ResetPasswordRepository>();
    repository.findByToken.mockResolvedValue(
      Object.assign(new ResetPassword(1), {
        email: 'gone@example.com',
        token: 't',
      }),
    );
    const userAccounts = mockOf<UserAccounts>();
    userAccounts.findByEmail.mockResolvedValue(null);

    const service = new ResetPasswordService(userAccounts, repository);

    await expect(
      service.execute({ token: 't', password: 'new' }),
    ).rejects.toBeInstanceOf(InvalidResetTokenError);
    expect(repository.delete).not.toHaveBeenCalled();
    expect(userAccounts.changePassword).not.toHaveBeenCalled();
  });
});
