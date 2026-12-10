import { Injectable } from '@nestjs/common';
import { Token } from '@iam/domain/entities/token';
import { RefreshTokenRevokedError } from '@iam/domain/errors/iam.errors';
import { TokenRepository } from '../ports/outbound/token.repository';

/** Keeps track of the refresh-token id issued to each user (rotation). */
@Injectable()
export class RefreshTokenIdsStorage {
  constructor(private readonly tokenRepository: TokenRepository) {}

  async insert(userId: number, tokenId: string): Promise<void> {
    const token = new Token();
    token.userId = userId;
    token.tokenId = tokenId;
    await this.tokenRepository.save(token);
  }

  /** @throws RefreshTokenRevokedError when no token is stored for the user. */
  async validate(userId: number, tokenId: string): Promise<boolean> {
    const storedToken = await this.tokenRepository.findByUserId(userId);
    if (!storedToken) throw new RefreshTokenRevokedError();

    return storedToken.tokenId === tokenId;
  }

  invalidate(userId: number): Promise<void> {
    return this.tokenRepository.deleteByUserId(userId);
  }
}
