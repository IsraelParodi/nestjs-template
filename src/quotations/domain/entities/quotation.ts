import { UserReference } from '@shared/domain/user-reference';

export const MARITIME_TRANSPORT = 'Transporte marítimo';

export class Quotations {
  public id?: number;
  public name: string;
  public lastname: string;
  public userType: string;
  public email: string;
  public phone: string;
  public phoneCode: string;
  public transportType: string;
  public documentType: string;
  public documentNumber: string;
  public shippingType: string | null;
  public cargoVolume: number;
  public containerCode: string;
  public origin: string;
  public destination: string;
  /** Reference to a country owned by the Localities module. */
  public countryId: number;
  public industryType: string;

  public createdBy?: UserReference;
  public updatedBy?: UserReference;
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor(id?: number) {
    this.id = id;
  }

  /** Only maritime transport has a shipping type (FCL/LCL...). */
  enforceTransportRules(): void {
    if (this.transportType !== MARITIME_TRANSPORT) this.shippingType = null;
  }
}
