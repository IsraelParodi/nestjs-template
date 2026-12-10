import { Repository } from 'typeorm';
import { mockOf } from '@test/unit/mock';
import { ListOfValuesDetail } from '@lov/domain/entities/lov-detail';
import { ListOfValuesDetailEntity } from './entities/lov-detail.entity';
import { ListOfValuesEntity } from './entities/lov.entity';
import { ListOfValuesDetailMapper } from './mappers/lov-detail.mapper';
import { TypeOrmListOfValuesDetailRepository } from './repositories/typeorm-lov-detail.repository';
import { TypeOrmListOfValuesRepository } from './repositories/typeorm-lov.repository';

describe('ListOfValuesDetailMapper', () => {
  it('maps a value loaded without its parent LOV', () => {
    const entity = Object.assign(new ListOfValuesDetailEntity(), {
      id: 7,
      name: 'PEN',
      detail: 'Sol',
    });
    expect(ListOfValuesDetailMapper.toDomain(entity).key).toBeUndefined();
  });

  it('persists a value without a parent reference', () => {
    const detail = Object.assign(new ListOfValuesDetail(7), { name: 'PEN' });
    expect(ListOfValuesDetailMapper.toPersistence(detail).key).toBeUndefined();
  });
});

describe('TypeORM LOV repositories', () => {
  it('return null when the row does not exist', async () => {
    const lovTypeorm = mockOf<Repository<ListOfValuesEntity>>();
    lovTypeorm.findOne.mockResolvedValue(null);
    const detailTypeorm = mockOf<Repository<ListOfValuesDetailEntity>>();
    detailTypeorm.findOne.mockResolvedValue(null);

    await expect(
      new TypeOrmListOfValuesRepository(lovTypeorm).findById(9),
    ).resolves.toBeNull();
    await expect(
      new TypeOrmListOfValuesDetailRepository(detailTypeorm).findById(9),
    ).resolves.toBeNull();
  });
});
