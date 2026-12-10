import { ForgotPasswordCommand } from '@iam/application/commands/authentication/forgot-password.command';

export abstract class ForgotPasswordUseCase {
  abstract execute(
    command: ForgotPasswordCommand,
  ): Promise<{ token: string } | void>;
}
