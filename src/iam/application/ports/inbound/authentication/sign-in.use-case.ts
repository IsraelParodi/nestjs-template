import { SignInCommand } from '@iam/application/commands/authentication/sign-in.command';
import { AuthTokens } from '@iam/application/services/auth-tokens.service';

export abstract class SignInUseCase {
  abstract execute(command: SignInCommand): Promise<AuthTokens>;
}
