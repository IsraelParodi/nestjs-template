import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerGuard } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '@users/users.module';
// Inbound ports and use cases
import { ForgotPasswordUseCase } from './application/ports/inbound/authentication/forgot-password.use-case';
import { RefreshTokenUseCase } from './application/ports/inbound/authentication/refresh-token.use-case';
import { ResetPasswordUseCase } from './application/ports/inbound/authentication/reset-password.use-case';
import { SignInUseCase } from './application/ports/inbound/authentication/sign-in.use-case';
import { SignUpUseCase } from './application/ports/inbound/authentication/sign-up.use-case';
import { ForgotPasswordService } from './application/use-cases/authentication/forgot-password.service';
import { RefreshTokenService } from './application/use-cases/authentication/refresh-token.service';
import { ResetPasswordService } from './application/use-cases/authentication/reset-password.service';
import { SignInService } from './application/use-cases/authentication/sign-in.service';
import { SignUpService } from './application/use-cases/authentication/sign-up.service';
import { AuthTokensService } from './application/services/auth-tokens.service';
import { RefreshTokenIdsStorage } from './application/services/refresh-token-ids.storage';
// Outbound ports and adapters
import { IamSettings } from './application/ports/outbound/iam-settings.port';
import { ResetPasswordRepository } from './application/ports/outbound/reset-password.repository';
import { TokenRepository } from './application/ports/outbound/token.repository';
import { TokenSigner } from './application/ports/outbound/token-signer.port';
import { UserAccounts } from './application/ports/outbound/user-accounts.port';
import { UsersAccountsAdapter } from './infrastructure/adapters/users/users-accounts.adapter';
import iamConfig from './infrastructure/config/iam.config';
import { IamSettingsAdapter } from './infrastructure/config/iam-settings.adapter';
import jwtConfig from './infrastructure/config/jwt.config';
import { ResetPasswordEntity } from './infrastructure/persistence/typeorm/entities/reset-password.entity';
import { TokenEntity } from './infrastructure/persistence/typeorm/entities/token.entity';
import { TypeOrmResetPasswordRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-reset-password.repository';
import { TypeOrmTokenRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-token.repository';
import { JwtTokenSigner } from './infrastructure/security/jwt-token-signer';
// Driving adapters
import { AccessTokenGuard } from './infrastructure/http/guards/access-token.guard';
import { AuthenticationGuard } from './infrastructure/http/guards/authentication.guard';
import { RolesGuard } from './infrastructure/http/guards/roles.guard';
import { AuthenticationController } from './presentation/http/authentication.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([TokenEntity, ResetPasswordEntity]),
    JwtModule.registerAsync(jwtConfig.asProvider()),
    ConfigModule.forFeature(jwtConfig),
    ConfigModule.forFeature(iamConfig),
    UsersModule,
  ],
  controllers: [AuthenticationController],
  providers: [
    // Global HTTP guards
    { provide: APP_GUARD, useClass: AuthenticationGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    AccessTokenGuard,
    // Inbound ports (use cases)
    { provide: SignUpUseCase, useClass: SignUpService },
    { provide: SignInUseCase, useClass: SignInService },
    { provide: RefreshTokenUseCase, useClass: RefreshTokenService },
    { provide: ForgotPasswordUseCase, useClass: ForgotPasswordService },
    { provide: ResetPasswordUseCase, useClass: ResetPasswordService },
    AuthTokensService,
    RefreshTokenIdsStorage,
    // Outbound ports (driven adapters)
    { provide: TokenRepository, useClass: TypeOrmTokenRepository },
    {
      provide: ResetPasswordRepository,
      useClass: TypeOrmResetPasswordRepository,
    },
    { provide: TokenSigner, useClass: JwtTokenSigner },
    { provide: UserAccounts, useClass: UsersAccountsAdapter },
    { provide: IamSettings, useClass: IamSettingsAdapter },
  ],
})
export class IamModule {}
