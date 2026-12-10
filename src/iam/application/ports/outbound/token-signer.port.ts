export interface AccessTokenClaims {
  sub: number;
  email: string;
  role: Record<string, unknown>;
}

export interface RefreshTokenClaims {
  sub: number;
  refreshTokenId: string;
}

export abstract class TokenSigner {
  abstract signAccessToken(claims: AccessTokenClaims): Promise<string>;
  abstract signRefreshToken(claims: RefreshTokenClaims): Promise<string>;
  /** @throws when the token is malformed, expired or not signed by us. */
  abstract verifyRefreshToken(token: string): Promise<RefreshTokenClaims>;
}
