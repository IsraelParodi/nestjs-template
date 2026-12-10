import { Token } from '@iam/domain/entities/token';

export abstract class TokenRepository {
  abstract save(token: Token): Promise<Token>;
  abstract findByUserId(userId: number): Promise<Token | null>;
  abstract deleteByUserId(userId: number): Promise<void>;
}
