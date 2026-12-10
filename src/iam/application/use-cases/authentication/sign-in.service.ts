import { Injectable } from '@nestjs/common';
import { InvalidCredentialsError } from '@iam/domain/errors/iam.errors';
import { SignInCommand } from '../../commands/authentication/sign-in.command';
import { SignInUseCase } from '../../ports/inbound/authentication/sign-in.use-case';
import { UserAccounts } from '../../ports/outbound/user-accounts.port';
import {
  AuthTokens,
  AuthTokensService,
} from '../../services/auth-tokens.service';

@Injectable()
export class SignInService implements SignInUseCase {
  constructor(
    private readonly userAccounts: UserAccounts,
    private readonly authTokensService: AuthTokensService,
  ) {}

  async execute({ email, password }: SignInCommand): Promise<AuthTokens> {
    const account = await this.userAccounts.verifyCredentials(email, password);
    if (!account) throw new InvalidCredentialsError();

    return this.authTokensService.generateTokens(account);
  }
}
