import { CreateLovCommand } from '@lov/application/commands/lov.commands';
import { ListOfValues } from '@lov/domain/entities/lov';

export abstract class CreateLovUseCase {
  abstract execute(command: CreateLovCommand): Promise<ListOfValues>;
}
