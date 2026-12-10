import { Complains } from '@complains/domain/entities/complains';
import {
  ComplainerCountry,
  ComplainerState,
} from '../ports/outbound/locations.port';

export interface ComplaintView {
  complaint: Complains;
  country: ComplainerCountry | null;
  state: ComplainerState | null;
}
