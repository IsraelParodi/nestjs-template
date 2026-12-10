import { ListOfValues } from '@lov/domain/entities/lov';

export abstract class GetLovUseCase {
  abstract execute(key: string): Promise<ListOfValues>;
}
