import { Role } from '@users/domain/entities/role';
import { CreateRoleCommand } from '@users/application/commands/roles/create-role.command';

export abstract class CreateRoleUseCase {
  abstract execute(command: CreateRoleCommand): Promise<Role>;
}
