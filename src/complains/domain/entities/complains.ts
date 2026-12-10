import { UserReference } from '@shared/domain/user-reference';
import { ComplaintBook } from '../value-objects/complaint-book.vo';
import { ComplainsStatus } from '../value-objects/complaint-status.vo';

export class Complains {
  public code: string;
  public status: ComplainsStatus;
  public nationalTaxpayerRegistry: string;
  public companyName: string;
  public documentType: string;
  public documentNumber: string;
  public complainerName: string;
  public complainerAddress: string;
  public complainerDistrict: string;
  public complainerPhone: string;
  public complainerPhoneCode: string;
  public complainerEmail: string;
  /** References to the Localities module, by id only. */
  public complainerStateId: number;
  public complainerCountryId: number;
  public serviceType: string;
  public currency: string;
  public amountComplained: number;
  public description: string;
  public type: string;
  public detail: string;
  public request: string;
  public emailsCopied: string[] = [];
  public updatedBy?: UserReference;
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor(public id?: number) {}

  /** Assigns the public code once the complaint has an identity. */
  assignCode(book: ComplaintBook = ComplaintBook.BOOK): void {
    this.code = `${book}-${this.id.toString().padStart(8, '0')}`;
  }
}
