import { EventBus } from '@shared/application/events';
import { PasswordHasher } from '@shared/application/ports';
import { mockOf } from '@test/unit/mock';
import { UserNotFoundError } from '@users/domain/errors/user-not-found.error';
import { UserRepository } from '../../ports/outbound/user.repository';
import { ChangePasswordService } from './change-password.service';

describe('ChangePasswordService', () => {
  it('fails when the user does not exist', async () => {
    const userRepository = mockOf<UserRepository>();
    userRepository.findById.mockResolvedValue(null);
    const service = new ChangePasswordService(
      userRepository,
      mockOf<PasswordHasher>(),
      mockOf<EventBus>(),
    );

    await expect(service.execute(9, 'secret')).rejects.toBeInstanceOf(
      UserNotFoundError,
    );
  });
});
