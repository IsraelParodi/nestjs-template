import { Injectable } from '@nestjs/common';
import { DeleteLovUseCase } from '../ports/inbound/delete-lov.use-case';
import { ListOfValuesRepository } from '../ports/outbound/lov.repository';

@Injectable()
export class DeleteLovService implements DeleteLovUseCase {
  constructor(
    private readonly listOfValuesRepository: ListOfValuesRepository,
  ) {}

  execute(id: number): Promise<void> {
    return this.listOfValuesRepository.delete(id);
  }
}
