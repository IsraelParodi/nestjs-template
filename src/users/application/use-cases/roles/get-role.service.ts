import { Injectable } from '@nestjs/common';
import { Role } from '@users/domain/entities/role';
import { RoleNotFoundError } from '@users/domain/errors/role-not-found.error';
import { GetRoleUseCase } from '../../ports/inbound/roles/get-role.use-case';
import { RoleRepository } from '../../ports/outbound/role.repository';

@Injectable()
export class GetRoleService implements GetRoleUseCase {
  constructor(private readonly roleRepository: RoleRepository) {}

  async execute(id: number): Promise<Role> {
    const role = await this.roleRepository.findById(id);
    if (!role) throw new RoleNotFoundError(id);

    return role;
  }
}
