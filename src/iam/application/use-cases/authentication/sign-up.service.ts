import { Injectable } from '@nestjs/common';
import { SignUpCommand } from '../../commands/authentication/sign-up.command';
import { SignUpUseCase } from '../../ports/inbound/authentication/sign-up.use-case';
import { IamSettings } from '../../ports/outbound/iam-settings.port';
import { UserAccounts } from '../../ports/outbound/user-accounts.port';

@Injectable()
export class SignUpService implements SignUpUseCase {
  constructor(
    private readonly userAccounts: UserAccounts,
    private readonly settings: IamSettings,
  ) {}

  async execute(command: SignUpCommand) {
    const { id } = await this.userAccounts.register({
      email: command.email,
      password: command.password,
      roleId: this.settings.signUpRoleId,
      name: command.name,
      lastname: command.lastname,
      businessTaxId: command.businessTaxId,
      legalName: command.legalName,
      countryId: command.country,
    });

    return { message: 'User created successfully', id };
  }
}
