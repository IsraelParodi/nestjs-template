import { Injectable } from '@nestjs/common';
import { DeleteManyContactUsUseCase } from '../ports/inbound/delete-many-contact-us.use-case';
import { ContactUsRepository } from '../ports/outbound/contact-us.repository';

@Injectable()
export class DeleteManyContactUsService implements DeleteManyContactUsUseCase {
  constructor(private readonly contactUsRepository: ContactUsRepository) {}

  execute(ids: number[], deletedBy: number): Promise<void> {
    return this.contactUsRepository.deleteMany(ids, deletedBy);
  }
}
