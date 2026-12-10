import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { ListOfValues } from '@lov/domain/entities/lov';

export abstract class ListLovUseCase {
  abstract execute(query: PageRequest): Promise<PaginatedResult<ListOfValues>>;
}
