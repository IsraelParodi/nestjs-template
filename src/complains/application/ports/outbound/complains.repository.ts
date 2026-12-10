import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { Complains } from '@complains/domain/entities/complains';

export abstract class ComplainsRepository {
  abstract findById(id: number): Promise<Complains | null>;
  abstract findAllPaginated(
    options: PageRequest,
  ): Promise<PaginatedResult<Complains>>;
  abstract save(complaint: Complains): Promise<Complains>;
  abstract delete(id: number): Promise<void>;
}
