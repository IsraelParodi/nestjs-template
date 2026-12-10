import { ListOfValuesDetail } from '@lov/domain/entities/lov-detail';

export abstract class ListOfValuesDetailRepository {
  abstract findById(id: number): Promise<ListOfValuesDetail | null>;
  abstract save(detail: ListOfValuesDetail): Promise<ListOfValuesDetail>;
  abstract delete(id: number): Promise<void>;
}
