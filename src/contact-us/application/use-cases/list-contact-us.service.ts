import { Injectable } from '@nestjs/common';
import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { ListContactUsUseCase } from '../ports/inbound/list-contact-us.use-case';
import { ContactUsRepository } from '../ports/outbound/contact-us.repository';
import { ContactUsView } from '../read-models/contact-us-view';
import { ContactUsViewAssembler } from '../read-models/contact-us-view.assembler';

@Injectable()
export class ListContactUsService implements ListContactUsUseCase {
  constructor(
    private readonly contactUsRepository: ContactUsRepository,
    private readonly assembler: ContactUsViewAssembler,
  ) {}

  async execute({
    page,
    limit,
  }: PageRequest): Promise<PaginatedResult<ContactUsView>> {
    const result = await this.contactUsRepository.findAllPaginated({
      page,
      limit,
    });

    return { ...result, data: await this.assembler.toViews(result.data) };
  }
}
