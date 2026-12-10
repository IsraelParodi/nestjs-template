import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TokenRepository } from '@iam/application/ports/outbound/token.repository';
import { Token } from '@iam/domain/entities/token';
import { TokenEntity } from '../entities/token.entity';
import { TokenMapper } from '../mappers/token.mapper';

@Injectable()
export class TypeOrmTokenRepository implements TokenRepository {
  constructor(
    @InjectRepository(TokenEntity)
    private readonly repository: Repository<TokenEntity>,
  ) {}

  async save(token: Token): Promise<Token> {
    const saved = await this.repository.save(TokenMapper.toPersistence(token));
    return TokenMapper.toDomain(saved);
  }

  async findByUserId(userId: number): Promise<Token | null> {
    const entity = await this.repository.findOne({ where: { userId } });
    return entity ? TokenMapper.toDomain(entity) : null;
  }

  async deleteByUserId(userId: number): Promise<void> {
    await this.repository.delete({ userId });
  }
}
