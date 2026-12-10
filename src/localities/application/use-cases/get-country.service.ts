import { Injectable } from '@nestjs/common';
import { Country } from '@localities/domain/entities/country';
import { CountryNotFoundError } from '@localities/domain/errors/country-not-found.error';
import { GetCountryUseCase } from '../ports/inbound/get-country.use-case';
import { CountryRepository } from '../ports/outbound/country.repository';

@Injectable()
export class GetCountryService implements GetCountryUseCase {
  constructor(private readonly countryRepository: CountryRepository) {}

  async execute(id: number): Promise<Country> {
    const country = await this.countryRepository.findById(id);

    if (!country) throw new CountryNotFoundError(id);

    return country;
  }
}
