import { Injectable } from '@nestjs/common';
import { DeleteRoleUseCase } from '../../ports/inbound/roles/delete-role.use-case';
import { RoleRepository } from '../../ports/outbound/role.repository';

@Injectable()
export class DeleteRoleService implements DeleteRoleUseCase {
  constructor(private readonly roleRepository: RoleRepository) {}

  execute(id: number): Promise<void> {
    return this.roleRepository.delete(id);
  }
}
