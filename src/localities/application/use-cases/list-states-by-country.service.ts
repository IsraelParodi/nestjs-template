import { Injectable } from '@nestjs/common';
import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { State } from '@localities/domain/entities/state';
import { ListStatesByCountryUseCase } from '../ports/inbound/list-states-by-country.use-case';
import { StateRepository } from '../ports/outbound/state.repository';

@Injectable()
export class ListStatesByCountryService implements ListStatesByCountryUseCase {
  constructor(private readonly stateRepository: StateRepository) {}

  execute(
    countryId: number,
    { page, limit }: PageRequest,
  ): Promise<PaginatedResult<State>> {
    return this.stateRepository.findAllPaginated(countryId, { page, limit });
  }
}
