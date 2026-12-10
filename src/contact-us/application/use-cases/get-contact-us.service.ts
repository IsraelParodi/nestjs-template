import { Injectable } from '@nestjs/common';
import { ContactUsNotFoundError } from '@contact-us/domain/errors/contact-us.errors';
import { GetContactUsUseCase } from '../ports/inbound/get-contact-us.use-case';
import { ContactUsRepository } from '../ports/outbound/contact-us.repository';
import { ContactUsView } from '../read-models/contact-us-view';
import { ContactUsViewAssembler } from '../read-models/contact-us-view.assembler';

@Injectable()
export class GetContactUsService implements GetContactUsUseCase {
  constructor(
    private readonly contactUsRepository: ContactUsRepository,
    private readonly assembler: ContactUsViewAssembler,
  ) {}

  async execute(id: number): Promise<ContactUsView> {
    const contactUs = await this.contactUsRepository.findById(id);
    if (!contactUs) throw new ContactUsNotFoundError(id);

    return this.assembler.toView(contactUs);
  }
}
