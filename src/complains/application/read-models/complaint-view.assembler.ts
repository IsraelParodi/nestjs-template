import { Injectable } from '@nestjs/common';
import { Complains } from '@complains/domain/entities/complains';
import { Locations } from '../ports/outbound/locations.port';
import { ComplaintView } from './complaint-view';

@Injectable()
export class ComplaintViewAssembler {
  constructor(private readonly locations: Locations) {}

  async toView(complaint: Complains): Promise<ComplaintView> {
    const [view] = await this.toViews([complaint]);
    return view;
  }

  /** Batches the location lookups to avoid N+1 calls. */
  async toViews(complaints: Complains[]): Promise<ComplaintView[]> {
    const unique = (ids: number[]) => [...new Set(ids.filter(Boolean))];
    const [countries, states] = await Promise.all([
      this.locations.findCountries(
        unique(complaints.map((c) => c.complainerCountryId)),
      ),
      this.locations.findStates(
        unique(complaints.map((c) => c.complainerStateId)),
      ),
    ]);
    const countryById = new Map(countries.map((c) => [c.id, c]));
    const stateById = new Map(states.map((s) => [s.id, s]));

    return complaints.map((complaint) => ({
      complaint,
      country: countryById.get(complaint.complainerCountryId) ?? null,
      state: stateById.get(complaint.complainerStateId) ?? null,
    }));
  }
}
