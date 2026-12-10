import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import {
  AccessTokenClaims,
  RefreshTokenClaims,
  TokenSigner,
} from '@iam/application/ports/outbound/token-signer.port';
import jwtConfig from '../config/jwt.config';

@Injectable()
export class JwtTokenSigner implements TokenSigner {
  constructor(
    private readonly jwtService: JwtService,
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
  ) {}

  signAccessToken(claims: AccessTokenClaims): Promise<string> {
    return this.sign(claims, this.jwtConfiguration.accessTokenTtl);
  }

  signRefreshToken(claims: RefreshTokenClaims): Promise<string> {
    return this.sign(claims, this.jwtConfiguration.refreshTokenTtl);
  }

  verifyRefreshToken(token: string): Promise<RefreshTokenClaims> {
    return this.jwtService.verifyAsync<RefreshTokenClaims>(token, {
      secret: this.jwtConfiguration.secret,
      audience: this.jwtConfiguration.audience,
      issuer: this.jwtConfiguration.issuer,
    });
  }

  private sign(payload: object, expiresIn: number): Promise<string> {
    return this.jwtService.signAsync(payload, {
      audience: this.jwtConfiguration.audience,
      issuer: this.jwtConfiguration.issuer,
      secret: this.jwtConfiguration.secret,
      expiresIn,
    });
  }
}
