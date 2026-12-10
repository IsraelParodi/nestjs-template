import { UserReference } from '@shared/domain/user-reference';
import { ListOfValuesDetail } from './lov-detail';

export class ListOfValues {
  public key: string;
  public description: string;
  public values?: ListOfValuesDetail[];

  public createdBy?: UserReference;
  public updatedBy?: UserReference;
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor(public id?: number) {}
}
