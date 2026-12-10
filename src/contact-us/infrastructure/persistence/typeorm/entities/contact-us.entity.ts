import { Column, Entity, ForeignKey, PrimaryGeneratedColumn } from 'typeorm';
import { AuditEntity } from '@shared/infrastructure/persistence/typeorm/audit.entity';

@Entity('contact-us')
export class ContactUsEntity extends AuditEntity {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'name' })
  name: string;

  @Column({ name: 'lastname' })
  lastname: string;

  /** Owned by the Localities module: referenced by id only. */
  @Column({ name: 'country', type: 'int', nullable: true })
  @ForeignKey('countries')
  countryId: number;

  @Column({ name: 'phone_code', nullable: true })
  phoneCode: string;

  @Column({ name: 'phone' })
  phone: string;

  @Column({ name: 'email' })
  email: string;

  @Column({ name: 'message', type: 'text' })
  message: string;

  @Column({ name: 'accept_privacy_policies', default: true })
  acceptPrivacyPolicies: boolean;

  @Column({ name: 'receive_additional_information', default: false })
  receiveAdditionalInformation: boolean;
}
