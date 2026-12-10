import { UpdateLovDetailCommand } from '@lov/application/commands/lov.commands';
import { ListOfValuesDetail } from '@lov/domain/entities/lov-detail';

export abstract class UpdateLovDetailUseCase {
  abstract execute(
    id: number,
    command: UpdateLovDetailCommand,
  ): Promise<ListOfValuesDetail>;
}
