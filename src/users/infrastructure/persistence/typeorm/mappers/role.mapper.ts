import { Permission } from '@users/domain/entities/permission';
import { Role } from '@users/domain/entities/role';
import { PermissionEntity } from '../entities/permission.entity';
import { RoleEntity } from '../entities/role.entity';

export class RoleMapper {
  static toDomain(entity: RoleEntity): Role {
    const role = new Role(entity.id, entity.name);
    role.description = entity.description;
    role.permissions = entity.permissions?.map((p) => {
      const permission = new Permission(p.id);
      permission.name = p.name;
      return permission;
    });
    return role;
  }

  static toPersistence(role: Role): RoleEntity {
    const entity = new RoleEntity();
    entity.id = role.id;
    entity.name = role.name;
    entity.description = role.description;
    entity.permissions = (role.permissions ?? []).map((permission) => {
      const permissionEntity = new PermissionEntity();
      permissionEntity.id = permission.id;
      permissionEntity.name = permission.name;
      return permissionEntity;
    });
    return entity;
  }
}
