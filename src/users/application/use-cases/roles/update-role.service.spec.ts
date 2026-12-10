import { mockOf } from '@test/unit/mock';
import { aRole } from '@test/unit/fixtures/users';
import { Permission } from '@users/domain/entities/permission';
import { RoleNotFoundError } from '@users/domain/errors/role-not-found.error';
import { RoleRepository } from '../../ports/outbound/role.repository';
import { UpdateRoleService } from './update-role.service';

describe('UpdateRoleService', () => {
  const roleRepository = mockOf<RoleRepository>();
  const service = new UpdateRoleService(roleRepository);

  beforeEach(() => roleRepository.save.mockImplementation(async (r) => r));

  it('fails when the role does not exist', async () => {
    roleRepository.findById.mockResolvedValue(null);
    await expect(service.execute(9, {})).rejects.toBeInstanceOf(
      RoleNotFoundError,
    );
  });

  it('keeps the current values when nothing is sent', async () => {
    const role = aRole();
    roleRepository.findById.mockResolvedValue(role);
    await expect(service.execute(2, {})).resolves.toEqual(aRole());
  });

  it('updates every provided field', async () => {
    roleRepository.findById.mockResolvedValue(aRole());

    const updated = await service.execute(2, {
      name: 'auditor',
      description: 'Auditor',
      permissions: [3, 4],
    });

    expect(updated).toMatchObject({ name: 'auditor', description: 'Auditor' });
    expect(updated.permissions).toEqual([new Permission(3), new Permission(4)]);
  });
});
