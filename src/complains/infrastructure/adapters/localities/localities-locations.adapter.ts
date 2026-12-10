import { Injectable } from '@nestjs/common';
import { LocalitiesApi } from '@localities/public-api';
import {
  ComplainerCountry,
  ComplainerState,
  Locations,
} from '@complains/application/ports/outbound/locations.port';

/** Adapts the Localities public API to the Complains module's own port. */
@Injectable()
export class LocalitiesLocationsAdapter implements Locations {
  constructor(private readonly localities: LocalitiesApi) {}

  findCountry(id: number): Promise<ComplainerCountry | null> {
    return this.localities.findCountryById(id);
  }

  findCountries(ids: number[]): Promise<ComplainerCountry[]> {
    return this.localities.findCountriesByIds(ids);
  }

  findState(
    countryId: number,
    stateId: number,
  ): Promise<ComplainerState | null> {
    return this.localities.findStateById(countryId, stateId);
  }

  findStates(ids: number[]): Promise<ComplainerState[]> {
    return this.localities.findStatesByIds(ids);
  }
}
