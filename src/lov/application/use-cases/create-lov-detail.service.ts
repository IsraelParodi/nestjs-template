import { Injectable } from '@nestjs/common';
import { userReference } from '@shared/domain/user-reference';
import { ListOfValuesDetail } from '@lov/domain/entities/lov-detail';
import { LovNotFoundError } from '@lov/domain/errors/lov.errors';
import { CreateLovDetailCommand } from '../commands/lov.commands';
import { CreateLovDetailUseCase } from '../ports/inbound/create-lov-detail.use-case';
import { ListOfValuesDetailRepository } from '../ports/outbound/lov-detail.repository';
import { ListOfValuesRepository } from '../ports/outbound/lov.repository';

@Injectable()
export class CreateLovDetailService implements CreateLovDetailUseCase {
  constructor(
    private readonly listOfValuesRepository: ListOfValuesRepository,
    private readonly listOfValuesDetailRepository: ListOfValuesDetailRepository,
  ) {}

  async execute(
    key: string,
    command: CreateLovDetailCommand,
  ): Promise<ListOfValuesDetail> {
    const listOfValues = await this.listOfValuesRepository.findByKey(key);
    if (!listOfValues) throw LovNotFoundError.withKey(key);

    const detail = new ListOfValuesDetail();
    detail.key = listOfValues;
    detail.name = command.name;
    detail.detail = command.detail;
    detail.createdBy = userReference(command.createdBy);

    const created = await this.listOfValuesDetailRepository.save(detail);
    return this.listOfValuesDetailRepository.findById(created.id);
  }
}
