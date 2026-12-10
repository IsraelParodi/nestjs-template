import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, In, Repository } from 'typeorm';
import {
  PaginatedResult,
  toPaginatedResult,
} from '@shared/application/pagination';
import {
  FindUsersOptions,
  UserRepository,
} from '@users/application/ports/outbound/user.repository';
import { User } from '@users/domain/entities/user';
import { UserAlreadyExistsError } from '@users/domain/errors/user-already-exists.error';
import { UserEntity } from '../entities/user.entity';
import { UserMapper } from '../mappers/user.mapper';

const PG_UNIQUE_VIOLATION = '23505';

@Injectable()
export class TypeOrmUserRepository implements UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly repository: Repository<UserEntity>,
  ) {}

  async findById(id: number): Promise<User | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? UserMapper.toDomain(entity) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const entity = await this.repository.findOne({ where: { email } });
    return entity ? UserMapper.toDomain(entity) : null;
  }

  exists(id: number): Promise<boolean> {
    return this.repository.exists({ where: { id } });
  }

  async findAllPaginated(
    options: FindUsersOptions,
  ): Promise<PaginatedResult<User>> {
    const where: FindOptionsWhere<UserEntity> = {};
    const { filters } = options;

    if (filters?.name) where.name = ILike(`%${filters.name}%`);
    if (filters?.lastname) where.lastname = ILike(`%${filters.lastname}%`);
    if (filters?.roleId) where.role = { id: filters.roleId };

    const [entities, total] = await this.repository.findAndCount({
      where,
      skip: (options.page - 1) * options.limit,
      take: options.limit,
      order: { id: 'DESC' },
    });

    return toPaginatedResult({
      data: entities.map(UserMapper.toDomain),
      total,
      page: options.page,
      limit: options.limit,
    });
  }

  async save(user: User): Promise<User> {
    try {
      const saved = await this.repository.save(UserMapper.toPersistence(user));
      return UserMapper.toDomain(saved as UserEntity);
    } catch (error) {
      if (error?.code === PG_UNIQUE_VIOLATION) {
        throw new UserAlreadyExistsError();
      }
      throw error;
    }
  }

  async delete(userId: number): Promise<void> {
    await this.repository.softDelete({ id: userId });
  }

  async deleteMany(userIds: number[]): Promise<void> {
    await this.repository.softDelete({ id: In(userIds) });
  }
}
