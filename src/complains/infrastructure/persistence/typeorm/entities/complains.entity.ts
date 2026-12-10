import { Column, Entity, ForeignKey, PrimaryGeneratedColumn } from 'typeorm';
import { AuditEntity } from '@shared/infrastructure/persistence/typeorm/audit.entity';
import { ComplainsStatus } from '@complains/domain/value-objects/complaint-status.vo';

@Entity('complains')
export class ComplainsEntity extends AuditEntity {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'code', unique: true, nullable: true })
  code: string;

  @Column({
    name: 'status',
    enum: ComplainsStatus,
    default: ComplainsStatus.PENDING,
  })
  status: ComplainsStatus;

  @Column({ name: 'national_taxpayer_registry' })
  nationalTaxpayerRegistry: string;

  @Column({ name: 'company_name' })
  companyName: string;

  @Column({ name: 'document_type' })
  documentType: string;

  @Column({ name: 'document_number' })
  documentNumber: string;

  @Column({ name: 'complainer_name' })
  complainerName: string;

  @Column({ name: 'complainer_address' })
  complainerAddress: string;

  @Column({ name: 'complainer_district' })
  complainerDistrict: string;

  @Column({ name: 'complainer_phone' })
  complainerPhone: string;

  @Column({ name: 'complainer_phone_code' })
  complainerPhoneCode: string;

  @Column({ name: 'complainer_email' })
  complainerEmail: string;

  /** Owned by the Localities module: referenced by id only. */
  @Column({ name: 'complainer_state', type: 'int', nullable: true })
  @ForeignKey('states')
  complainerStateId: number;

  /** Owned by the Localities module: referenced by id only. */
  @Column({ name: 'complainer_country', type: 'int', nullable: true })
  @ForeignKey('countries')
  complainerCountryId: number;

  @Column({ name: 'service_type' })
  serviceType: string;

  @Column({ name: 'currency' })
  currency: string;

  @Column({ name: 'amount_complained', type: 'decimal' })
  amountComplained: number;

  @Column({ name: 'description' })
  description: string;

  @Column({ name: 'type' })
  type: string;

  @Column({ name: 'detail' })
  detail: string;

  @Column({ name: 'request' })
  request: string;

  @Column({ name: 'emails_copied', type: 'simple-array', default: '' })
  emailsCopied: string[];
}
