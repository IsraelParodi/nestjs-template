import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { AuditEntity } from '@shared/infrastructure/persistence/typeorm/audit.entity';
import { RoleEntity } from './role.entity';

@Entity('permissions')
export class PermissionEntity extends AuditEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @ManyToMany(() => RoleEntity, (role) => role.permissions)
  roles: RoleEntity[];
}
