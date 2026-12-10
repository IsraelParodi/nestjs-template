import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { Role } from '@users/domain/entities/role';

export abstract class RoleRepository {
  abstract findById(id: number): Promise<Role | null>;
  abstract findAllPaginated(
    options: PageRequest,
  ): Promise<PaginatedResult<Role>>;
  abstract save(role: Role): Promise<Role>;
  abstract delete(roleId: number): Promise<void>;
  abstract existsByName(name: string): Promise<boolean>;
}
