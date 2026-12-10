import { Injectable } from '@nestjs/common';
import { InvalidResetTokenError } from '@iam/domain/errors/iam.errors';
import { ResetPasswordCommand } from '../../commands/authentication/reset-password.command';
import { ResetPasswordUseCase } from '../../ports/inbound/authentication/reset-password.use-case';
import { ResetPasswordRepository } from '../../ports/outbound/reset-password.repository';
import { UserAccounts } from '../../ports/outbound/user-accounts.port';

@Injectable()
export class ResetPasswordService implements ResetPasswordUseCase {
  constructor(
    private readonly userAccounts: UserAccounts,
    private readonly resetPasswordRepository: ResetPasswordRepository,
  ) {}

  async execute({ token, password }: ResetPasswordCommand): Promise<void> {
    const resetToken = await this.resetPasswordRepository.findByToken(token);
    if (!resetToken) throw new InvalidResetTokenError();

    const account = await this.userAccounts.findByEmail(resetToken.email);
    if (!account) throw new InvalidResetTokenError();

    // The token is single-use: consume it before changing the password.
    await this.resetPasswordRepository.delete(resetToken.token);

    // The Users module persists the change and publishes UserAccessChangedEvent.
    await this.userAccounts.changePassword(account.id, password);
  }
}
