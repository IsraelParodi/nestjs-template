import { Injectable } from '@nestjs/common';
import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { Country } from '@localities/domain/entities/country';
import { ListCountriesUseCase } from '../ports/inbound/list-countries.use-case';
import { CountryRepository } from '../ports/outbound/country.repository';

@Injectable()
export class ListCountriesService implements ListCountriesUseCase {
  constructor(private readonly countryRepository: CountryRepository) {}

  execute({ page, limit }: PageRequest): Promise<PaginatedResult<Country>> {
    return this.countryRepository.findAllPaginated({ page, limit });
  }
}
