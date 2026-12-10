import { Injectable } from '@nestjs/common';
import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { ListComplainsUseCase } from '../ports/inbound/list-complains.use-case';
import { ComplainsRepository } from '../ports/outbound/complains.repository';
import { ComplaintView } from '../read-models/complaint-view';
import { ComplaintViewAssembler } from '../read-models/complaint-view.assembler';

@Injectable()
export class ListComplainService implements ListComplainsUseCase {
  constructor(
    private readonly complainsRepository: ComplainsRepository,
    private readonly assembler: ComplaintViewAssembler,
  ) {}

  async execute({
    page,
    limit,
  }: PageRequest): Promise<PaginatedResult<ComplaintView>> {
    const result = await this.complainsRepository.findAllPaginated({
      page,
      limit,
    });
    return { ...result, data: await this.assembler.toViews(result.data) };
  }
}
