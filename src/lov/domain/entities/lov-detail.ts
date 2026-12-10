import { UserReference } from '@shared/domain/user-reference';
import { ListOfValues } from './lov';

export class ListOfValuesDetail {
  public key: ListOfValues;
  public name: string;
  public detail: string;

  public createdBy?: UserReference;
  public updatedBy?: UserReference;
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor(public id?: number) {}
}
