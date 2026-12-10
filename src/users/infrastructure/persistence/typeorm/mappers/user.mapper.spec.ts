import { aUser } from '@test/unit/fixtures/users';
import { UserEntity } from '../entities/user.entity';
import { UserMapper } from './user.mapper';

describe('UserMapper', () => {
  it('maps a bare entity (no role, country, phone or address)', () => {
    const entity = Object.assign(new UserEntity(), {
      id: 1,
      email: 'user@example.com',
      passwordHash: 'hash',
      role: null,
      countryId: null,
      phone: null,
      address: null,
    });

    const user = UserMapper.toDomain(entity);

    expect(user.role).toBeUndefined();
    expect(user.countryId).toBeUndefined();
    expect(user.phone).toBeUndefined();
    expect(user.address).toBeUndefined();
  });

  it('persists missing optional references as null', () => {
    const entity = UserMapper.toPersistence(
      aUser({
        role: undefined,
        countryId: undefined,
        phone: undefined,
        address: undefined,
      }),
    );

    expect(entity).toMatchObject({
      role: undefined,
      countryId: null,
      phone: null,
      address: null,
    });
  });
});
