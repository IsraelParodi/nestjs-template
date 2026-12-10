import { SignUpCommand } from '@iam/application/commands/authentication/sign-up.command';

export abstract class SignUpUseCase {
  abstract execute(
    command: SignUpCommand,
  ): Promise<{ message: string; id: number }>;
}
