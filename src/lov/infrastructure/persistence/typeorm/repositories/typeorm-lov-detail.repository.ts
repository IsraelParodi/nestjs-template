import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ListOfValuesDetailRepository } from '@lov/application/ports/outbound/lov-detail.repository';
import { ListOfValuesDetail } from '@lov/domain/entities/lov-detail';
import { ListOfValuesDetailEntity } from '../entities/lov-detail.entity';
import { ListOfValuesDetailMapper } from '../mappers/lov-detail.mapper';

@Injectable()
export class TypeOrmListOfValuesDetailRepository
  implements ListOfValuesDetailRepository
{
  constructor(
    @InjectRepository(ListOfValuesDetailEntity)
    private readonly repository: Repository<ListOfValuesDetailEntity>,
  ) {}

  async findById(id: number): Promise<ListOfValuesDetail | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? ListOfValuesDetailMapper.toDomain(entity) : null;
  }

  async save(detail: ListOfValuesDetail): Promise<ListOfValuesDetail> {
    const saved = await this.repository.save(
      ListOfValuesDetailMapper.toPersistence(detail),
    );
    return ListOfValuesDetailMapper.toDomain(saved);
  }

  async delete(id: number): Promise<void> {
    await this.repository.delete({ id });
  }
}
