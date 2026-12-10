import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { State } from '@localities/domain/entities/state';

export abstract class StateRepository {
  abstract findByCountryAndStateId(
    countryId: number,
    stateId: number,
  ): Promise<State | null>;
  abstract findByIds(ids: number[]): Promise<State[]>;
  abstract findAllPaginated(
    countryId: number,
    options: PageRequest,
  ): Promise<PaginatedResult<State>>;
}
