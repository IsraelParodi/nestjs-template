import { Injectable } from '@nestjs/common';
import { userReference } from '@shared/domain/user-reference';
import { ListOfValues } from '@lov/domain/entities/lov';
import { LovNotFoundError } from '@lov/domain/errors/lov.errors';
import { UpdateLovCommand } from '../commands/lov.commands';
import { UpdateLovUseCase } from '../ports/inbound/update-lov.use-case';
import { ListOfValuesRepository } from '../ports/outbound/lov.repository';

@Injectable()
export class UpdateLovService implements UpdateLovUseCase {
  constructor(
    private readonly listOfValuesRepository: ListOfValuesRepository,
  ) {}

  async execute(id: number, command: UpdateLovCommand): Promise<ListOfValues> {
    const listOfValues = await this.listOfValuesRepository.findById(id);
    if (!listOfValues) throw LovNotFoundError.withId(id);

    if (command.key !== undefined) listOfValues.key = command.key;
    if (command.description !== undefined) {
      listOfValues.description = command.description;
    }
    listOfValues.updatedBy = userReference(command.updatedBy);

    return this.listOfValuesRepository.save(listOfValues);
  }
}
