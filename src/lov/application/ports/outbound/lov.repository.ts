import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { ListOfValues } from '@lov/domain/entities/lov';

export abstract class ListOfValuesRepository {
  abstract findById(id: number): Promise<ListOfValues | null>;
  /** Loads the LOV together with its values. */
  abstract findByKey(key: string): Promise<ListOfValues | null>;
  abstract findAllPaginated(
    options: PageRequest,
  ): Promise<PaginatedResult<ListOfValues>>;
  abstract save(lov: ListOfValues): Promise<ListOfValues>;
  abstract delete(id: number): Promise<void>;
}
