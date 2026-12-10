import { Injectable } from '@nestjs/common';
import { EventBus } from '@shared/application/events';
import { PasswordHasher } from '@shared/application/ports';
import { User } from '@users/domain/entities/user';
import { Email } from '@users/domain/value-objects/email.vo';
import { RoleNotFoundError } from '@users/domain/errors/role-not-found.error';
import { UserCountryNotFoundError } from '@users/domain/errors/country-not-found.error';
import { UserNotFoundError } from '@users/domain/errors/user-not-found.error';
import { UserAccessChangedEvent } from '@users/public-api/events/user-access-changed.event';
import { UpdateUserCommand } from '../../commands/users/update-user.command';
import { UpdateUserUseCase } from '../../ports/inbound/users/update-user.use-case';
import { CountryCatalog } from '../../ports/outbound/country-catalog.port';
import { RoleRepository } from '../../ports/outbound/role.repository';
import { UserRepository } from '../../ports/outbound/user.repository';
import { UserView } from '../../read-models/user-view';
import { UserViewAssembler } from '../../read-models/user-view.assembler';

@Injectable()
export class UpdateUserService implements UpdateUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly roleRepository: RoleRepository,
    private readonly countryCatalog: CountryCatalog,
    private readonly passwordHasher: PasswordHasher,
    private readonly eventBus: EventBus,
    private readonly userViewAssembler: UserViewAssembler,
  ) {}

  async execute(id: number, command: UpdateUserCommand): Promise<UserView> {
    const existing = await this.userRepository.findById(id);
    if (!existing) throw UserNotFoundError.generic();

    const role = command.roleId
      ? await this.roleRepository.findById(command.roleId)
      : existing.role;
    if (!role) throw new RoleNotFoundError(command.roleId);

    if (
      command.countryId &&
      !(await this.countryCatalog.findById(command.countryId))
    ) {
      throw new UserCountryNotFoundError(command.countryId);
    }

    const passwordHash = command.password
      ? await this.passwordHasher.hash(command.password)
      : existing.passwordHash;

    const updatedUser = User.restore({
      id: existing.id,
      email: command.email ? new Email(command.email) : existing.email,
      passwordHash,
      role,
      countryId: command.countryId ?? existing.countryId,
      name: command.name ?? existing.name,
      lastname: command.lastname ?? existing.lastname,
      businessTaxId: command.businessTaxId ?? existing.businessTaxId,
      legalName: command.legalName ?? existing.legalName,
      phone: command.phone ?? existing.phone,
      address: command.address ?? existing.address,
      createdAt: existing.createdAt,
      updatedAt: new Date(),
    });

    const saved = await this.userRepository.save(updatedUser);

    if (command.email || command.password) {
      await this.eventBus.publish(
        new UserAccessChangedEvent(saved.id, saved.email.getValue()),
      );
    }

    return this.userViewAssembler.toView(saved);
  }
}
