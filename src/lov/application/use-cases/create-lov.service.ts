import { Injectable } from '@nestjs/common';
import { userReference } from '@shared/domain/user-reference';
import { ListOfValues } from '@lov/domain/entities/lov';
import {
  LovAlreadyExistsError,
  LovCreatorNotFoundError,
} from '@lov/domain/errors/lov.errors';
import { CreateLovCommand } from '../commands/lov.commands';
import { CreateLovUseCase } from '../ports/inbound/create-lov.use-case';
import { ListOfValuesRepository } from '../ports/outbound/lov.repository';
import { UserDirectory } from '../ports/outbound/user-directory.port';

@Injectable()
export class CreateLovService implements CreateLovUseCase {
  constructor(
    private readonly listOfValuesRepository: ListOfValuesRepository,
    private readonly userDirectory: UserDirectory,
  ) {}

  async execute(command: CreateLovCommand): Promise<ListOfValues> {
    if (!(await this.userDirectory.exists(command.createdBy))) {
      throw new LovCreatorNotFoundError();
    }

    if (await this.listOfValuesRepository.findByKey(command.key)) {
      throw new LovAlreadyExistsError();
    }

    const listOfValues = new ListOfValues();
    listOfValues.key = command.key;
    listOfValues.description = command.description;
    listOfValues.createdBy = userReference(command.createdBy);

    const created = await this.listOfValuesRepository.save(listOfValues);
    return this.listOfValuesRepository.findById(created.id);
  }
}
