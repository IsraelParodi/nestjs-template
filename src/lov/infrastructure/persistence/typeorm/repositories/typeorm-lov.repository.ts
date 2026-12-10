import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  PageRequest,
  PaginatedResult,
  toPaginatedResult,
} from '@shared/application/pagination';
import { ListOfValuesRepository } from '@lov/application/ports/outbound/lov.repository';
import { ListOfValues } from '@lov/domain/entities/lov';
import { ListOfValuesEntity } from '../entities/lov.entity';
import { ListOfValuesMapper } from '../mappers/lov.mapper';

@Injectable()
export class TypeOrmListOfValuesRepository implements ListOfValuesRepository {
  constructor(
    @InjectRepository(ListOfValuesEntity)
    private readonly repository: Repository<ListOfValuesEntity>,
  ) {}

  async findById(id: number): Promise<ListOfValues | null> {
    const entity = await this.repository.findOne({
      where: { id },
      relations: ['values'],
    });
    return entity ? ListOfValuesMapper.toDomain(entity) : null;
  }

  async findByKey(key: string): Promise<ListOfValues | null> {
    const entity = await this.repository.findOne({
      where: { key },
      relations: ['values'],
    });
    return entity ? ListOfValuesMapper.toDomain(entity) : null;
  }

  async findAllPaginated({
    page,
    limit,
  }: PageRequest): Promise<PaginatedResult<ListOfValues>> {
    const [entities, total] = await this.repository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });

    return toPaginatedResult({
      data: entities.map(ListOfValuesMapper.toDomain),
      total,
      page,
      limit,
    });
  }

  async save(listOfValues: ListOfValues): Promise<ListOfValues> {
    const saved = await this.repository.save(
      ListOfValuesMapper.toPersistence(listOfValues),
    );
    return ListOfValuesMapper.toDomain(saved);
  }

  async delete(id: number): Promise<void> {
    await this.repository.delete({ id });
  }
}
