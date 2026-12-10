import { RefreshTokenCommand } from '@iam/application/commands/authentication/refresh-token.command';
import { AuthTokens } from '@iam/application/services/auth-tokens.service';

export abstract class RefreshTokenUseCase {
  abstract execute(command: RefreshTokenCommand): Promise<AuthTokens>;
}
