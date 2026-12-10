import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import {
  PageRequest,
  PaginatedResult,
  toPaginatedResult,
} from '@shared/application/pagination';
import { RoleRepository } from '@users/application/ports/outbound/role.repository';
import { Role } from '@users/domain/entities/role';
import { RoleEntity } from '../entities/role.entity';
import { RoleMapper } from '../mappers/role.mapper';

@Injectable()
export class TypeOrmRoleRepository implements RoleRepository {
  constructor(
    @InjectRepository(RoleEntity)
    private readonly repository: Repository<RoleEntity>,
  ) {}

  async findById(id: number): Promise<Role | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? RoleMapper.toDomain(entity) : null;
  }

  async findAllPaginated({
    page,
    limit,
  }: PageRequest): Promise<PaginatedResult<Role>> {
    const [entities, total] = await this.repository
      .createQueryBuilder('role')
      .leftJoinAndSelect('role.permissions', 'permission')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return toPaginatedResult({
      data: entities.map(RoleMapper.toDomain),
      total,
      page,
      limit,
    });
  }

  async save(role: Role): Promise<Role> {
    const saved = await this.repository.save(RoleMapper.toPersistence(role));
    return RoleMapper.toDomain(saved);
  }

  async delete(roleId: number): Promise<void> {
    await this.repository.softDelete({ id: roleId });
  }

  existsByName(name: string): Promise<boolean> {
    return this.repository.exists({ where: { name, deletedAt: IsNull() } });
  }
}
