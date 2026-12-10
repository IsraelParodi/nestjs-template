import { Injectable } from '@nestjs/common';
import { User } from '@users/domain/entities/user';
import { CountryCatalog } from '../ports/outbound/country-catalog.port';
import { UserView } from './user-view';

@Injectable()
export class UserViewAssembler {
  constructor(private readonly countryCatalog: CountryCatalog) {}

  async toView(user: User): Promise<UserView> {
    const country = user.countryId
      ? await this.countryCatalog.findById(user.countryId)
      : null;

    return { user, country };
  }

  /** Batches the country lookups to avoid N+1 calls. */
  async toViews(users: User[]): Promise<UserView[]> {
    const ids = [...new Set(users.map((u) => u.countryId).filter(Boolean))];
    const countries = await this.countryCatalog.findByIds(ids);
    const byId = new Map(countries.map((c) => [c.id, c]));

    return users.map((user) => ({
      user,
      country: byId.get(user.countryId) ?? null,
    }));
  }
}
