import {
  Column,
  Entity,
  ForeignKey,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { AuditEntity } from '@shared/infrastructure/persistence/typeorm/audit.entity';
import { RoleEntity } from './role.entity';

@Entity('users')
export class UserEntity extends AuditEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ unique: true })
  email: string;

  @Column({ name: 'password' })
  passwordHash: string;

  @ManyToOne(() => RoleEntity, { eager: true })
  @JoinColumn({ name: 'role_id' })
  role: RoleEntity;

  @Column()
  name: string;

  @Column()
  lastname: string;

  @Column({ name: 'business_tax_id' })
  businessTaxId: string;

  @Column({ name: 'legal_name' })
  legalName: string;

  /** Owned by the Localities module: referenced by id only. */
  @Column({ name: 'country_id', type: 'int', nullable: true })
  @ForeignKey('countries')
  countryId?: number | null;

  @Column({ nullable: true, name: 'phone_code' })
  phoneCode?: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  address?: string;
}
