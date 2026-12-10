import { CountryDto, StateDto } from '@localities/public-api';

/**
 * The complaint response exposes full country/state data, so the port reuses
 * the published DTOs of the Localities module (part of its public contract).
 */
export type ComplainerCountry = CountryDto;
export type ComplainerState = StateDto;

export abstract class Locations {
  abstract findCountry(id: number): Promise<ComplainerCountry | null>;
  abstract findCountries(ids: number[]): Promise<ComplainerCountry[]>;
  abstract findState(
    countryId: number,
    stateId: number,
  ): Promise<ComplainerState | null>;
  abstract findStates(ids: number[]): Promise<ComplainerState[]>;
}
