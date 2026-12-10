import { Injectable } from '@nestjs/common';
import { Permission } from '@users/domain/entities/permission';
import { Role } from '@users/domain/entities/role';
import { RoleNotFoundError } from '@users/domain/errors/role-not-found.error';
import { UpdateRoleCommand } from '../../commands/roles/update-role.command';
import { UpdateRoleUseCase } from '../../ports/inbound/roles/update-role.use-case';
import { RoleRepository } from '../../ports/outbound/role.repository';

@Injectable()
export class UpdateRoleService implements UpdateRoleUseCase {
  constructor(private readonly roleRepository: RoleRepository) {}

  async execute(id: number, command: UpdateRoleCommand): Promise<Role> {
    const role = await this.roleRepository.findById(id);
    if (!role) throw new RoleNotFoundError(id);

    if (command.name !== undefined) role.name = command.name;
    if (command.description !== undefined) {
      role.description = command.description;
    }
    if (command.permissions !== undefined) {
      role.permissions = command.permissions.map((pid) => new Permission(pid));
    }

    return this.roleRepository.save(role);
  }
}
