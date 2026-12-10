import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  ForeignKey,
  UpdateDateColumn,
} from 'typeorm';

/**
 * Audit columns shared by every table.
 *
 * The author columns reference the `users` table by id only. `@ForeignKey`
 * keeps the database constraint without importing another module's entity.
 */
export abstract class AuditEntity {
  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'timestamp', nullable: true })
  deletedAt: Date;

  @Column({ name: 'created_by', type: 'int', nullable: true })
  @ForeignKey('users')
  createdById?: number | null;

  @Column({ name: 'updated_by', type: 'int', nullable: true })
  @ForeignKey('users')
  updatedById?: number | null;

  @Column({ name: 'deleted_by', type: 'int', nullable: true })
  @ForeignKey('users')
  deletedById?: number | null;
}
