import { Injectable } from '@nestjs/common';
import { PaginatedResult } from '@shared/application/pagination';
import { ListUsersQuery } from '../../commands/users/list-users.query';
import { ListUsersUseCase } from '../../ports/inbound/users/list-users.use-case';
import { UserRepository } from '../../ports/outbound/user.repository';
import { UserView } from '../../read-models/user-view';
import { UserViewAssembler } from '../../read-models/user-view.assembler';

@Injectable()
export class ListUsersService implements ListUsersUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly userViewAssembler: UserViewAssembler,
  ) {}

  async execute({
    page,
    limit,
    ...filters
  }: ListUsersQuery): Promise<PaginatedResult<UserView>> {
    const result = await this.userRepository.findAllPaginated({
      page,
      limit,
      filters,
    });

    return {
      ...result,
      data: await this.userViewAssembler.toViews(result.data),
    };
  }
}
