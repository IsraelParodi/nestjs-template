import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { Country } from '@localities/domain/entities/country';

export abstract class ListCountriesUseCase {
  abstract execute(query: PageRequest): Promise<PaginatedResult<Country>>;
}
