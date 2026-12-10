import { Permission } from '@users/domain/entities/permission';
import { Role } from '@users/domain/entities/role';
import { User } from '@users/domain/entities/user';
import { Email } from '@users/domain/value-objects/email.vo';
import { RestoreUserProps } from '@users/domain/props/restore-user.props';

export function aRole(overrides: Partial<Role> = {}): Role {
  const role = new Role(2, 'customer');
  role.description = 'Cliente';
  role.permissions = [Object.assign(new Permission(1), { name: 'read' })];
  return Object.assign(role, overrides);
}

export function aUser(overrides: Partial<RestoreUserProps> = {}): User {
  return User.restore({
    id: 1,
    email: new Email('user@example.com'),
    passwordHash: 'hash',
    role: aRole(),
    name: 'Ada',
    lastname: 'Lovelace',
    businessTaxId: '20123456789',
    legalName: 'Ada SAC',
    countryId: 170,
    phone: '999999999',
    address: 'Lima',
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-02T00:00:00Z'),
    ...overrides,
  });
}
