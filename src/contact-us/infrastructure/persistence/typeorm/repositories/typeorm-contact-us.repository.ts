import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import {
  PageRequest,
  PaginatedResult,
  toPaginatedResult,
} from '@shared/application/pagination';
import { ContactUsRepository } from '@contact-us/application/ports/outbound/contact-us.repository';
import { ContactUs } from '@contact-us/domain/entities/contact-us';
import { ContactUsEntity } from '../entities/contact-us.entity';
import { ContactUsMapper } from '../mappers/contact-us.mapper';

@Injectable()
export class TypeOrmContactUsRepository implements ContactUsRepository {
  constructor(
    @InjectRepository(ContactUsEntity)
    private readonly repository: Repository<ContactUsEntity>,
  ) {}

  async save(contactUs: ContactUs): Promise<ContactUs> {
    const saved = await this.repository.save(
      ContactUsMapper.toPersistence(contactUs),
    );
    return ContactUsMapper.toDomain(saved);
  }

  async findById(id: number): Promise<ContactUs | null> {
    const entity = await this.repository.findOne({
      where: { id },
      withDeleted: true,
    });
    return entity ? ContactUsMapper.toDomain(entity) : null;
  }

  async findAllPaginated({
    page,
    limit,
  }: PageRequest): Promise<PaginatedResult<ContactUs>> {
    const [entities, total] = await this.repository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });

    return toPaginatedResult({
      data: entities.map(ContactUsMapper.toDomain),
      total,
      page,
      limit,
    });
  }

  async delete(id: number, deletedBy?: number): Promise<void> {
    await this.repository.update({ id }, { deletedById: deletedBy });
    await this.repository.softDelete({ id });
  }

  async deleteMany(ids: number[], deletedBy?: number): Promise<void> {
    await this.repository.update({ id: In(ids) }, { deletedById: deletedBy });
    await this.repository.softDelete({ id: In(ids) });
  }
}
