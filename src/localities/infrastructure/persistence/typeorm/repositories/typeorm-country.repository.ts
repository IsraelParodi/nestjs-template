import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import {
  PageRequest,
  PaginatedResult,
  toPaginatedResult,
} from '@shared/application/pagination';
import { CountryRepository } from '@localities/application/ports/outbound/country.repository';
import { Country } from '@localities/domain/entities/country';
import { CountryEntity } from '../entities/country.entity';
import { CountryMapper } from '../mappers/country.mapper';

@Injectable()
export class TypeOrmCountryRepository implements CountryRepository {
  constructor(
    @InjectRepository(CountryEntity)
    private readonly repository: Repository<CountryEntity>,
  ) {}

  async findById(id: number): Promise<Country | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? CountryMapper.toDomain(entity) : null;
  }

  async findByIds(ids: number[]): Promise<Country[]> {
    const entities = await this.repository.findBy({ id: In(ids) });
    return entities.map(CountryMapper.toDomain);
  }

  async findAllPaginated(
    options: PageRequest,
  ): Promise<PaginatedResult<Country>> {
    const [entities, total] = await this.repository.findAndCount({
      skip: (options.page - 1) * options.limit,
      take: options.limit,
      order: { id: 'ASC' },
    });

    return toPaginatedResult({
      data: entities.map(CountryMapper.toDomain),
      total,
      page: options.page,
      limit: options.limit,
    });
  }
}
