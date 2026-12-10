import { Injectable } from '@nestjs/common';
import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { ListOfValues } from '@lov/domain/entities/lov';
import { ListLovUseCase } from '../ports/inbound/list-lov.use-case';
import { ListOfValuesRepository } from '../ports/outbound/lov.repository';

@Injectable()
export class ListLovService implements ListLovUseCase {
  constructor(
    private readonly listOfValuesRepository: ListOfValuesRepository,
  ) {}

  execute({
    page,
    limit,
  }: PageRequest): Promise<PaginatedResult<ListOfValues>> {
    return this.listOfValuesRepository.findAllPaginated({ page, limit });
  }
}
