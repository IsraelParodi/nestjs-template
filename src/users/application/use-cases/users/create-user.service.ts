import { Injectable } from '@nestjs/common';
import { EventBus } from '@shared/application/events';
import { PasswordHasher } from '@shared/application/ports';
import { User } from '@users/domain/entities/user';
import { Email } from '@users/domain/value-objects/email.vo';
import { RoleNotFoundError } from '@users/domain/errors/role-not-found.error';
import { UserCountryNotFoundError } from '@users/domain/errors/country-not-found.error';
import { UserRegisteredEvent } from '@users/public-api/events/user-registered.event';
import { CreateUserCommand } from '../../commands/users/create-user.command';
import { CreateUserUseCase } from '../../ports/inbound/users/create-user.use-case';
import { CountryCatalog } from '../../ports/outbound/country-catalog.port';
import { RoleRepository } from '../../ports/outbound/role.repository';
import { UserRepository } from '../../ports/outbound/user.repository';
import { UserView } from '../../read-models/user-view';
import { UserViewAssembler } from '../../read-models/user-view.assembler';

@Injectable()
export class CreateUserService implements CreateUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly roleRepository: RoleRepository,
    private readonly countryCatalog: CountryCatalog,
    private readonly passwordHasher: PasswordHasher,
    private readonly eventBus: EventBus,
    private readonly userViewAssembler: UserViewAssembler,
  ) {}

  async execute(command: CreateUserCommand): Promise<UserView> {
    const [role, country] = await Promise.all([
      this.roleRepository.findById(command.roleId),
      command.countryId
        ? this.countryCatalog.findById(command.countryId)
        : Promise.resolve(null),
    ]);

    if (!role) throw new RoleNotFoundError(command.roleId);
    if (command.countryId && !country) {
      throw new UserCountryNotFoundError(command.countryId);
    }

    const user = User.create({
      email: new Email(command.email),
      passwordHash: await this.passwordHasher.hash(command.password),
      role,
      countryId: command.countryId,
      name: command.name,
      lastname: command.lastname,
      businessTaxId: command.businessTaxId,
      legalName: command.legalName,
      phone: command.phone,
    });

    const saved = await this.userRepository.save(user);

    await this.eventBus.publish(
      new UserRegisteredEvent(
        saved.id,
        saved.email.getValue(),
        user.phone,
        command.password,
      ),
    );

    const created = await this.userRepository.findById(saved.id);
    return this.userViewAssembler.toView(created);
  }
}
