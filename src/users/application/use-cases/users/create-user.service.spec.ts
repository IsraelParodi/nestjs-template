import { EventBus } from '@shared/application/events';
import { PasswordHasher } from '@shared/application/ports';
import { mockOf } from '@test/unit/mock';
import { aRole, aUser } from '@test/unit/fixtures/users';
import { UserCountryNotFoundError } from '@users/domain/errors/country-not-found.error';
import { RoleNotFoundError } from '@users/domain/errors/role-not-found.error';
import { UserRegisteredEvent } from '@users/public-api';
import { CreateUserCommand } from '../../commands/users/create-user.command';
import { CountryCatalog } from '../../ports/outbound/country-catalog.port';
import { RoleRepository } from '../../ports/outbound/role.repository';
import { UserRepository } from '../../ports/outbound/user.repository';
import { UserViewAssembler } from '../../read-models/user-view.assembler';
import { CreateUserService } from './create-user.service';

describe('CreateUserService', () => {
  const userRepository = mockOf<UserRepository>();
  const roleRepository = mockOf<RoleRepository>();
  const countryCatalog = mockOf<CountryCatalog>();
  const passwordHasher = mockOf<PasswordHasher>();
  const eventBus = mockOf<EventBus>();
  const assembler = mockOf<UserViewAssembler>();
  const service = new CreateUserService(
    userRepository,
    roleRepository,
    countryCatalog,
    passwordHasher,
    eventBus,
    assembler,
  );

  const command: CreateUserCommand = {
    email: 'new@example.com',
    password: 'secret',
    roleId: 2,
    name: 'New',
    lastname: 'User',
    businessTaxId: '20123456789',
    legalName: 'New SAC',
    countryId: 170,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    roleRepository.findById.mockResolvedValue(aRole());
    countryCatalog.findById.mockResolvedValue({ id: 170, name: 'Peru' });
    passwordHasher.hash.mockResolvedValue('hash');
    userRepository.save.mockImplementation(async () => aUser({ id: 5 }));
    userRepository.findById.mockResolvedValue(aUser({ id: 5 }));
  });

  it('fails when the role does not exist', async () => {
    roleRepository.findById.mockResolvedValue(null);
    await expect(service.execute(command)).rejects.toBeInstanceOf(
      RoleNotFoundError,
    );
  });

  it('fails when the given country does not exist', async () => {
    countryCatalog.findById.mockResolvedValue(null);
    await expect(service.execute(command)).rejects.toBeInstanceOf(
      UserCountryNotFoundError,
    );
  });

  it('skips the country lookup when no country is given', async () => {
    await service.execute({ ...command, countryId: undefined });

    expect(countryCatalog.findById).not.toHaveBeenCalled();
    expect(eventBus.publish).toHaveBeenCalledWith(
      expect.any(UserRegisteredEvent),
    );
    expect(assembler.toView).toHaveBeenCalledWith(aUser({ id: 5 }));
  });
});
