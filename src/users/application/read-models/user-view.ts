import { User } from '@users/domain/entities/user';
import { CountrySummary } from '../ports/outbound/country-catalog.port';

/** A user enriched with data owned by other modules, ready to be presented. */
export interface UserView {
  user: User;
  country: CountrySummary | null;
}
