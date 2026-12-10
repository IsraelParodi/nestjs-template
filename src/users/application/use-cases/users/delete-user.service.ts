import { Injectable } from '@nestjs/common';
import { DeleteUserUseCase } from '../../ports/inbound/users/delete-user.use-case';
import { UserRepository } from '../../ports/outbound/user.repository';

@Injectable()
export class DeleteUserService implements DeleteUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: number): Promise<void> {
    await this.userRepository.delete(id);
  }
}
