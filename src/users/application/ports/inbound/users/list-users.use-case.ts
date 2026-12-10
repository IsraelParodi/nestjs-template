import { PaginatedResult } from '@shared/application/pagination';
import { ListUsersQuery } from '@users/application/commands/users/list-users.query';
import { UserView } from '@users/application/read-models/user-view';

export abstract class ListUsersUseCase {
  abstract execute(query: ListUsersQuery): Promise<PaginatedResult<UserView>>;
}
