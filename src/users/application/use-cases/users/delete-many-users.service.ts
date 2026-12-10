import { Injectable } from '@nestjs/common';
import { DeleteManyUsersUseCase } from '../../ports/inbound/users/delete-many-users.use-case';
import { UserRepository } from '../../ports/outbound/user.repository';

@Injectable()
export class DeleteManyUsersService implements DeleteManyUsersUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(ids: number[]): Promise<void> {
    await this.userRepository.deleteMany(ids);
  }
}
