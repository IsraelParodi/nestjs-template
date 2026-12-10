import { UpdateUserCommand } from '@users/application/commands/users/update-user.command';
import { UserView } from '@users/application/read-models/user-view';

export abstract class UpdateUserUseCase {
  abstract execute(id: number, command: UpdateUserCommand): Promise<UserView>;
}
