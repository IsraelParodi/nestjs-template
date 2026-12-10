import { Injectable } from '@nestjs/common';
import { DeleteContactUsUseCase } from '../ports/inbound/delete-contact-us.use-case';
import { ContactUsRepository } from '../ports/outbound/contact-us.repository';

@Injectable()
export class DeleteContactUsService implements DeleteContactUsUseCase {
  constructor(private readonly contactUsRepository: ContactUsRepository) {}

  execute(id: number, deletedBy: number): Promise<void> {
    return this.contactUsRepository.delete(id, deletedBy);
  }
}
