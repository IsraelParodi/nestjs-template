import { UpdateLovCommand } from '@lov/application/commands/lov.commands';
import { ListOfValues } from '@lov/domain/entities/lov';

export abstract class UpdateLovUseCase {
  abstract execute(
    id: number,
    command: UpdateLovCommand,
  ): Promise<ListOfValues>;
}
