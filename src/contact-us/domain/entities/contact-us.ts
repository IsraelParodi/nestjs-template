import { UserReference } from '@shared/domain/user-reference';

export class ContactUs {
  public id?: number;
  public name: string;
  public lastname: string;
  /** Reference to a country owned by the Localities module. */
  public countryId: number;
  public phoneCode: string;
  public phone: string;
  public email: string;
  public message: string;
  public acceptPrivacyPolicies: boolean;
  public receiveAdditionalInformation: boolean;

  public createdBy?: UserReference;
  public updatedBy?: UserReference;
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor(id?: number) {
    this.id = id;
  }
}
