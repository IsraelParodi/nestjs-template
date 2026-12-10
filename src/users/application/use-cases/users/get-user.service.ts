import { Injectable } from '@nestjs/common';
import { UserNotFoundError } from '@users/domain/errors/user-not-found.error';
import { GetUserUseCase } from '../../ports/inbound/users/get-user.use-case';
import { UserRepository } from '../../ports/outbound/user.repository';
import { UserView } from '../../read-models/user-view';
import { UserViewAssembler } from '../../read-models/user-view.assembler';

@Injectable()
export class GetUserService implements GetUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly userViewAssembler: UserViewAssembler,
  ) {}

  async execute(id: number): Promise<UserView> {
    const user = await this.userRepository.findById(id);
    if (!user) throw UserNotFoundError.withId(id);

    return this.userViewAssembler.toView(user);
  }
}
