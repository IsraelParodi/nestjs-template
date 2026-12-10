import { CountryDto, StateDto } from './localities.dto';

/**
 * Public contract of the Localities module. Other modules depend on this
 * abstraction (injected by its class token), never on localities internals.
 */
export abstract class LocalitiesApi {
  abstract findCountryById(id: number): Promise<CountryDto | null>;
  abstract findCountriesByIds(ids: number[]): Promise<CountryDto[]>;
  abstract findStateById(
    countryId: number,
    stateId: number,
  ): Promise<StateDto | null>;
  abstract findStatesByIds(ids: number[]): Promise<StateDto[]>;
}
