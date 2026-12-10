import { Injectable } from '@nestjs/common';
import { userReference } from '@shared/domain/user-reference';
import { ListOfValuesDetail } from '@lov/domain/entities/lov-detail';
import { LovDetailNotFoundError } from '@lov/domain/errors/lov.errors';
import { UpdateLovDetailCommand } from '../commands/lov.commands';
import { UpdateLovDetailUseCase } from '../ports/inbound/update-lov-detail.use-case';
import { ListOfValuesDetailRepository } from '../ports/outbound/lov-detail.repository';

@Injectable()
export class UpdateLovDetailService implements UpdateLovDetailUseCase {
  constructor(
    private readonly listOfValuesDetailRepository: ListOfValuesDetailRepository,
  ) {}

  async execute(
    id: number,
    command: UpdateLovDetailCommand,
  ): Promise<ListOfValuesDetail> {
    const detail = await this.listOfValuesDetailRepository.findById(id);
    if (!detail) throw new LovDetailNotFoundError(id);

    if (command.name !== undefined) detail.name = command.name;
    if (command.detail !== undefined) detail.detail = command.detail;
    detail.updatedBy = userReference(command.updatedBy);

    await this.listOfValuesDetailRepository.save(detail);
    return this.listOfValuesDetailRepository.findById(id);
  }
}
