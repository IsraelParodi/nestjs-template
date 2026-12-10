import { UserView } from '@users/application/read-models/user-view';

export abstract class GetUserUseCase {
  abstract execute(id: number): Promise<UserView>;
}
