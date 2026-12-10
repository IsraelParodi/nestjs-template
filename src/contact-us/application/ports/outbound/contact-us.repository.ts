import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { ContactUs } from '@contact-us/domain/entities/contact-us';

export abstract class ContactUsRepository {
  abstract findById(id: number): Promise<ContactUs | null>;
  abstract findAllPaginated(
    options: PageRequest,
  ): Promise<PaginatedResult<ContactUs>>;
  abstract save(contactUs: ContactUs): Promise<ContactUs>;
  abstract delete(id: number, deletedBy?: number): Promise<void>;
  abstract deleteMany(ids: number[], deletedBy?: number): Promise<void>;
}
