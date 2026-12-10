import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { AuditEntity } from '@shared/infrastructure/persistence/typeorm/audit.entity';

@Entity('reset_passwords')
export class ResetPasswordEntity extends AuditEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  token: string;
}
