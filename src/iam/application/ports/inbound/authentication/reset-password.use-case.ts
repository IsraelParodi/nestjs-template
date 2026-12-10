import { ResetPasswordCommand } from '@iam/application/commands/authentication/reset-password.command';

export abstract class ResetPasswordUseCase {
  abstract execute(command: ResetPasswordCommand): Promise<void>;
}
