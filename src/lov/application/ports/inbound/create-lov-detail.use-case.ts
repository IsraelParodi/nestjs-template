import { CreateLovDetailCommand } from '@lov/application/commands/lov.commands';
import { ListOfValuesDetail } from '@lov/domain/entities/lov-detail';

export abstract class CreateLovDetailUseCase {
  abstract execute(
    key: string,
    command: CreateLovDetailCommand,
  ): Promise<ListOfValuesDetail>;
}
