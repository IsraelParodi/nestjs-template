import { EventBus } from '@shared/application/events';
import { PasswordHasher } from '@shared/application/ports';
import { mockOf } from '@test/unit/mock';
import { aRole, aUser } from '@test/unit/fixtures/users';
import { User } from '@users/domain/entities/user';
import { UserCountryNotFoundError } from '@users/domain/errors/country-not-found.error';
import { RoleNotFoundError } from '@users/domain/errors/role-not-found.error';
import { UserNotFoundError } from '@users/domain/errors/user-not-found.error';
import { UserAccessChangedEvent } from '@users/public-api';
import { CountryCatalog } from '../../ports/outbound/country-catalog.port';
import { RoleRepository } from '../../ports/outbound/role.repository';
import { UserRepository } from '../../ports/outbound/user.repository';
import { UserViewAssembler } from '../../read-models/user-view.assembler';
import { UpdateUserService } from './update-user.service';

describe('UpdateUserService', () => {
  const userRepository = mockOf<UserRepository>();
  const roleRepository = mockOf<RoleRepository>();
  const countryCatalog = mockOf<CountryCatalog>();
  const passwordHasher = mockOf<PasswordHasher>();
  const eventBus = mockOf<EventBus>();
  const assembler = mockOf<UserViewAssembler>();
  const service = new UpdateUserService(
    userRepository,
    roleRepository,
    countryCatalog,
    passwordHasher,
    eventBus,
    assembler,
  );

  const saved = (): User => {
    const { calls } = userRepository.save.mock;
    return calls[calls.length - 1][0];
  };

  beforeEach(() => {
    jest.clearAllMocks();
    userRepository.findById.mockResolvedValue(aUser());
    userRepository.save.mockImplementation(async (user) => user);
    passwordHasher.hash.mockResolvedValue('new-hash');
  });

  it('fails when the user does not exist', async () => {
    userRepository.findById.mockResolvedValue(null);
    await expect(service.execute(1, { updatedBy: 1 })).rejects.toBeInstanceOf(
      UserNotFoundError,
    );
  });

  it('fails when the new role does not exist', async () => {
    roleRepository.findById.mockResolvedValue(null);
    await expect(
      service.execute(1, { roleId: 9, updatedBy: 1 }),
    ).rejects.toBeInstanceOf(RoleNotFoundError);
  });

  it('fails when the new country does not exist', async () => {
    countryCatalog.findById.mockResolvedValue(null);
    await expect(
      service.execute(1, { countryId: 999, updatedBy: 1 }),
    ).rejects.toBeInstanceOf(UserCountryNotFoundError);
  });

  it('keeps every current value when nothing changes and publishes nothing', async () => {
    await service.execute(1, { updatedBy: 1 });

    const user = saved();
    const existing = aUser();
    expect(user).toMatchObject({
      email: existing.email,
      passwordHash: 'hash',
      role: existing.role,
      countryId: 170,
      name: 'Ada',
      lastname: 'Lovelace',
      businessTaxId: '20123456789',
      legalName: 'Ada SAC',
      phone: '999999999',
      address: 'Lima',
    });
    expect(roleRepository.findById).not.toHaveBeenCalled();
    expect(eventBus.publish).not.toHaveBeenCalled();
  });

  it('applies every change and notifies an e-mail change', async () => {
    roleRepository.findById.mockResolvedValue(aRole({ id: 1, name: 'admin' }));
    countryCatalog.findById.mockResolvedValue({ id: 140, name: 'Chile' });

    await service.execute(1, {
      email: 'other@example.com',
      roleId: 1,
      countryId: 140,
      name: 'Grace',
      lastname: 'Hopper',
      businessTaxId: '10123456789',
      legalName: 'Grace SAC',
      phone: '988888888',
      address: 'Santiago',
      updatedBy: 1,
    });

    expect(saved()).toMatchObject({
      email: { value: 'other@example.com' },
      role: { id: 1 },
      countryId: 140,
      name: 'Grace',
      lastname: 'Hopper',
      businessTaxId: '10123456789',
      legalName: 'Grace SAC',
      phone: '988888888',
      address: 'Santiago',
    });
    expect(eventBus.publish).toHaveBeenCalledWith(
      expect.objectContaining({ userId: 1, email: 'other@example.com' }),
    );
  });

  it('hashes a new password and notifies the access change', async () => {
    await service.execute(1, { password: 'new-secret', updatedBy: 1 });

    expect(passwordHasher.hash).toHaveBeenCalledWith('new-secret');
    expect(saved().passwordHash).toBe('new-hash');
    expect(eventBus.publish).toHaveBeenCalledWith(
      expect.any(UserAccessChangedEvent),
    );
  });
});
