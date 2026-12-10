import { Injectable } from '@nestjs/common';
import { randomBytes } from 'node:crypto';
import { EventBus } from '@shared/application/events';
import { ResetPassword } from '@iam/domain/entities/reset-password';
import { AccountNotFoundByEmailError } from '@iam/domain/errors/iam.errors';
import { PasswordResetRequestedEvent } from '@iam/public-api/events/password-reset-requested.event';
import { ForgotPasswordCommand } from '../../commands/authentication/forgot-password.command';
import { ForgotPasswordUseCase } from '../../ports/inbound/authentication/forgot-password.use-case';
import { IamSettings } from '../../ports/outbound/iam-settings.port';
import { ResetPasswordRepository } from '../../ports/outbound/reset-password.repository';
import { UserAccounts } from '../../ports/outbound/user-accounts.port';

@Injectable()
export class ForgotPasswordService implements ForgotPasswordUseCase {
  constructor(
    private readonly userAccounts: UserAccounts,
    private readonly resetPasswordRepository: ResetPasswordRepository,
    private readonly settings: IamSettings,
    private readonly eventBus: EventBus,
  ) {}

  async execute({ email }: ForgotPasswordCommand) {
    const account = await this.userAccounts.findByEmail(email);
    if (!account) throw new AccountNotFoundByEmailError();

    const token = randomBytes(32).toString('hex');
    const resetPassword =
      (await this.resetPasswordRepository.findByEmail(email)) ??
      Object.assign(new ResetPassword(), { email });
    resetPassword.token = token;

    await this.resetPasswordRepository.save(resetPassword);

    await this.eventBus.publish(
      new PasswordResetRequestedEvent(
        email,
        `${this.settings.passwordResetUrl}?token=${token}`,
      ),
    );

    if (this.settings.exposeResetToken) return { token };
  }
}
