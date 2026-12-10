import { userReference } from '@shared/domain/user-reference';
import { ListOfValues } from '@lov/domain/entities/lov';
import { ListOfValuesEntity } from '../entities/lov.entity';
import { ListOfValuesDetailMapper } from './lov-detail.mapper';

export class ListOfValuesMapper {
  static toDomain(entity: ListOfValuesEntity): ListOfValues {
    const listOfValues = new ListOfValues(entity.id);

    listOfValues.key = entity.key;
    listOfValues.description = entity.description;

    if (Array.isArray(entity.values) && entity.values.length) {
      listOfValues.values = entity.values.map(
        ListOfValuesDetailMapper.toDomainEmbedded,
      );
    }

    listOfValues.createdBy = userReference(entity.createdById);
    listOfValues.updatedBy = userReference(entity.updatedById);
    listOfValues.createdAt = entity.createdAt;
    listOfValues.updatedAt = entity.updatedAt;

    return listOfValues;
  }

  static toPersistence(listOfValues: ListOfValues): ListOfValuesEntity {
    const entity = new ListOfValuesEntity();

    if (listOfValues.id !== undefined) entity.id = listOfValues.id;
    entity.key = listOfValues.key;
    entity.description = listOfValues.description;
    entity.createdById = listOfValues.createdBy?.id;
    entity.updatedById = listOfValues.updatedBy?.id;
    entity.createdAt = listOfValues.createdAt;
    entity.updatedAt = listOfValues.updatedAt;

    return entity;
  }
}
