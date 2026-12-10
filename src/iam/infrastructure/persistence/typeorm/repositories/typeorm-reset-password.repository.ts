import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ResetPasswordRepository } from '@iam/application/ports/outbound/reset-password.repository';
import { ResetPassword } from '@iam/domain/entities/reset-password';
import { ResetPasswordEntity } from '../entities/reset-password.entity';
import { ResetPasswordMapper } from '../mappers/reset-password.mapper';

@Injectable()
export class TypeOrmResetPasswordRepository implements ResetPasswordRepository {
  constructor(
    @InjectRepository(ResetPasswordEntity)
    private readonly repository: Repository<ResetPasswordEntity>,
  ) {}

  async save(resetPassword: ResetPassword): Promise<ResetPassword> {
    const saved = await this.repository.save(
      ResetPasswordMapper.toPersistence(resetPassword),
    );
    return ResetPasswordMapper.toDomain(saved);
  }

  async findByEmail(email: string): Promise<ResetPassword | null> {
    const entity = await this.repository.findOne({ where: { email } });
    return entity ? ResetPasswordMapper.toDomain(entity) : null;
  }

  async findByToken(token: string): Promise<ResetPassword | null> {
    const entity = await this.repository.findOne({ where: { token } });
    return entity ? ResetPasswordMapper.toDomain(entity) : null;
  }

  async delete(token: string): Promise<void> {
    await this.repository.delete({ token });
  }
}
