import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { Role } from '@users/domain/entities/role';

export abstract class ListRolesUseCase {
  abstract execute(query: PageRequest): Promise<PaginatedResult<Role>>;
}
