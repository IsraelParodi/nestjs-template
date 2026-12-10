import { userReference } from '@shared/domain/user-reference';
import { ListOfValues } from '@lov/domain/entities/lov';
import { ListOfValuesDetail } from '@lov/domain/entities/lov-detail';
import { ListOfValuesDetailEntity } from '../entities/lov-detail.entity';
import { ListOfValuesEntity } from '../entities/lov.entity';

export class ListOfValuesDetailMapper {
  static toDomain(entity: ListOfValuesDetailEntity): ListOfValuesDetail {
    const detail = ListOfValuesDetailMapper.toDomainEmbedded(entity);

    if (entity.key) {
      const key = new ListOfValues(entity.key.id);
      key.key = entity.key.key;
      detail.key = key;
    }

    return detail;
  }

  /** Maps a value nested inside its LOV (without the back-reference). */
  static toDomainEmbedded(
    entity: ListOfValuesDetailEntity,
  ): ListOfValuesDetail {
    const detail = new ListOfValuesDetail(entity.id);

    detail.name = entity.name;
    detail.detail = entity.detail;
    detail.createdBy = userReference(entity.createdById);
    detail.updatedBy = userReference(entity.updatedById);
    detail.createdAt = entity.createdAt;
    detail.updatedAt = entity.updatedAt;

    return detail;
  }

  static toPersistence(detail: ListOfValuesDetail): ListOfValuesDetailEntity {
    const entity = new ListOfValuesDetailEntity();

    entity.id = detail.id;
    entity.name = detail.name;
    entity.detail = detail.detail;
    if (detail.key) {
      // Reference only: the parent LOV is never modified through its values.
      entity.key = { id: detail.key.id } as ListOfValuesEntity;
    }
    entity.createdById = detail.createdBy?.id;
    entity.updatedById = detail.updatedBy?.id;
    entity.createdAt = detail.createdAt;
    entity.updatedAt = detail.updatedAt;

    return entity;
  }
}
