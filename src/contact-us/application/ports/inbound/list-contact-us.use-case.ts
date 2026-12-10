import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { ContactUsView } from '@contact-us/application/read-models/contact-us-view';

export abstract class ListContactUsUseCase {
  abstract execute(query: PageRequest): Promise<PaginatedResult<ContactUsView>>;
}
