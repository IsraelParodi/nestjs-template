import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { Country } from '@localities/domain/entities/country';

export abstract class CountryRepository {
  abstract findById(id: number): Promise<Country | null>;
  abstract findByIds(ids: number[]): Promise<Country[]>;
  abstract findAllPaginated(
    options: PageRequest,
  ): Promise<PaginatedResult<Country>>;
}
