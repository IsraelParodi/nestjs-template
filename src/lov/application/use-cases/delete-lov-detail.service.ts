import { Injectable } from '@nestjs/common';
import { DeleteLovDetailUseCase } from '../ports/inbound/delete-lov-detail.use-case';
import { ListOfValuesDetailRepository } from '../ports/outbound/lov-detail.repository';

@Injectable()
export class DeleteLovDetailService implements DeleteLovDetailUseCase {
  constructor(
    private readonly listOfValuesDetailRepository: ListOfValuesDetailRepository,
  ) {}

  execute(id: number): Promise<void> {
    return this.listOfValuesDetailRepository.delete(id);
  }
}
