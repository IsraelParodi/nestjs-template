import { CreateUserCommand } from '@users/application/commands/users/create-user.command';
import { UserView } from '@users/application/read-models/user-view';

export abstract class CreateUserUseCase {
  abstract execute(command: CreateUserCommand): Promise<UserView>;
}
