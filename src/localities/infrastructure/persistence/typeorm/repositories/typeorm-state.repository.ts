import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import {
  PageRequest,
  PaginatedResult,
  toPaginatedResult,
} from '@shared/application/pagination';
import { StateRepository } from '@localities/application/ports/outbound/state.repository';
import { State } from '@localities/domain/entities/state';
import { StateEntity } from '../entities/state.entity';
import { StateMapper } from '../mappers/state.mapper';

@Injectable()
export class TypeOrmStateRepository implements StateRepository {
  constructor(
    @InjectRepository(StateEntity)
    private readonly repository: Repository<StateEntity>,
  ) {}

  async findByCountryAndStateId(
    countryId: number,
    stateId: number,
  ): Promise<State | null> {
    const entity = await this.repository.findOne({
      where: { countryId, id: stateId },
    });
    return entity ? StateMapper.toDomain(entity) : null;
  }

  async findByIds(ids: number[]): Promise<State[]> {
    const entities = await this.repository.findBy({ id: In(ids) });
    return entities.map(StateMapper.toDomain);
  }

  async findAllPaginated(
    countryId: number,
    options: PageRequest,
  ): Promise<PaginatedResult<State>> {
    const [entities, total] = await this.repository.findAndCount({
      where: { countryId },
      skip: (options.page - 1) * options.limit,
      take: options.limit,
      order: { id: 'ASC' },
    });

    return toPaginatedResult({
      data: entities.map(StateMapper.toDomain),
      total,
      page: options.page,
      limit: options.limit,
    });
  }
}
