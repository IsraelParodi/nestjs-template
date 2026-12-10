import { Injectable } from '@nestjs/common';
import { EventBus } from '@shared/application/events';
import { PasswordHasher } from '@shared/application/ports';
import { UserNotFoundError } from '@users/domain/errors/user-not-found.error';
import { UserAccessChangedEvent } from '@users/public-api/events/user-access-changed.event';
import { ChangePasswordUseCase } from '../../ports/inbound/users/change-password.use-case';
import { UserRepository } from '../../ports/outbound/user.repository';

@Injectable()
export class ChangePasswordService implements ChangePasswordUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly eventBus: EventBus,
  ) {}

  async execute(userId: number, newPassword: string): Promise<void> {
    const user = await this.userRepository.findById(userId);
    if (!user) throw UserNotFoundError.generic();

    const passwordHash = await this.passwordHasher.hash(newPassword);
    const saved = await this.userRepository.save(
      user.changePassword(passwordHash),
    );

    await this.eventBus.publish(
      new UserAccessChangedEvent(saved.id, saved.email.getValue()),
    );
  }
}
