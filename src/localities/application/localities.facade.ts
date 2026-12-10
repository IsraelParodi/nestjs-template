import { Injectable } from '@nestjs/common';
import { Country } from '@localities/domain/entities/country';
import { State } from '@localities/domain/entities/state';
import { CountryDto, LocalitiesApi, StateDto } from '@localities/public-api';
import { CountryRepository } from './ports/outbound/country.repository';
import { StateRepository } from './ports/outbound/state.repository';

/** Implementation of the module's public API. */
@Injectable()
export class LocalitiesFacade implements LocalitiesApi {
  constructor(
    private readonly countryRepository: CountryRepository,
    private readonly stateRepository: StateRepository,
  ) {}

  async findCountryById(id: number): Promise<CountryDto | null> {
    const country = await this.countryRepository.findById(id);
    return country ? toCountryDto(country) : null;
  }

  async findCountriesByIds(ids: number[]): Promise<CountryDto[]> {
    if (!ids.length) return [];
    const countries = await this.countryRepository.findByIds(ids);
    return countries.map(toCountryDto);
  }

  async findStateById(
    countryId: number,
    stateId: number,
  ): Promise<StateDto | null> {
    const state = await this.stateRepository.findByCountryAndStateId(
      countryId,
      stateId,
    );
    return state ? toStateDto(state) : null;
  }

  async findStatesByIds(ids: number[]): Promise<StateDto[]> {
    if (!ids.length) return [];
    const states = await this.stateRepository.findByIds(ids);
    return states.map(toStateDto);
  }
}

const toCountryDto = (country: Country): CountryDto => ({ ...country });
const toStateDto = (state: State): StateDto => ({ ...state });
