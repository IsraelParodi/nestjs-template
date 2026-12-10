import { Injectable } from '@nestjs/common';
import { Permission } from '@users/domain/entities/permission';
import { Role } from '@users/domain/entities/role';
import { RoleAlreadyExistsError } from '@users/domain/errors/role-already-exists.error';
import { CreateRoleCommand } from '../../commands/roles/create-role.command';
import { CreateRoleUseCase } from '../../ports/inbound/roles/create-role.use-case';
import { RoleRepository } from '../../ports/outbound/role.repository';

@Injectable()
export class CreateRoleService implements CreateRoleUseCase {
  constructor(private readonly roleRepository: RoleRepository) {}

  async execute(command: CreateRoleCommand): Promise<Role> {
    if (await this.roleRepository.existsByName(command.name)) {
      throw new RoleAlreadyExistsError();
    }

    const role = new Role();
    role.name = command.name;
    role.description = command.description;
    role.permissions = command.permissions?.map((id) => new Permission(id));

    return this.roleRepository.save(role);
  }
}
