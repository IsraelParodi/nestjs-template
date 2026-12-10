import { Injectable } from '@nestjs/common';
import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { Role } from '@users/domain/entities/role';
import { ListRolesUseCase } from '../../ports/inbound/roles/list-roles.use-case';
import { RoleRepository } from '../../ports/outbound/role.repository';

@Injectable()
export class ListRolesService implements ListRolesUseCase {
  constructor(private readonly roleRepository: RoleRepository) {}

  execute({ page, limit }: PageRequest): Promise<PaginatedResult<Role>> {
    return this.roleRepository.findAllPaginated({ page, limit });
  }
}
