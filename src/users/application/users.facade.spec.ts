import { PasswordHasher } from '@shared/application/ports';
import { mockOf } from '@test/unit/mock';
import { aRole, aUser } from '@test/unit/fixtures/users';
import { ChangePasswordUseCase } from './ports/inbound/users/change-password.use-case';
import { CreateUserUseCase } from './ports/inbound/users/create-user.use-case';
import { UserRepository } from './ports/outbound/user.repository';
import { UsersFacade } from './users.facade';

describe('UsersFacade', () => {
  const userRepository = mockOf<UserRepository>();
  const passwordHasher = mockOf<PasswordHasher>();
  const facade = new UsersFacade(
    userRepository,
    passwordHasher,
    mockOf<CreateUserUseCase>(),
    mockOf<ChangePasswordUseCase>(),
  );

  it('returns null when the user does not exist', async () => {
    userRepository.findById.mockResolvedValue(null);
    await expect(facade.findById(99)).resolves.toBeNull();
  });

  it('maps the user to an account including role permissions', async () => {
    userRepository.findById.mockResolvedValue(aUser());
    await expect(facade.findById(1)).resolves.toEqual({
      id: 1,
      email: 'user@example.com',
      role: {
        id: 2,
        name: 'customer',
        description: 'Cliente',
        permissions: [{ id: 1, name: 'read' }],
      },
    });
  });

  it('maps a role without permissions', async () => {
    userRepository.findById.mockResolvedValue(
      aUser({ role: aRole({ permissions: undefined }) }),
    );
    const account = await facade.findById(1);
    expect(account.role.permissions).toBeUndefined();
  });
});
