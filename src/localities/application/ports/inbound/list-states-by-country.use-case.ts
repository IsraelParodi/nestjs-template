import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { State } from '@localities/domain/entities/state';

export abstract class ListStatesByCountryUseCase {
  abstract execute(
    countryId: number,
    query: PageRequest,
  ): Promise<PaginatedResult<State>>;
}
