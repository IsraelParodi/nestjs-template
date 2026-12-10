import { Role } from '../entities/role';
import { Email } from '../value-objects/email.vo';

export interface RestoreUserProps {
  id: number;
  email: Email;
  passwordHash: string;
  role: Role;
  name: string;
  lastname: string;
  businessTaxId: string;
  legalName: string;
  /** Reference to a country owned by the Localities module. */
  countryId?: number;
  phone?: string;
  address?: string;
  createdAt: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}
