import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { Auth, AuthType } from '@shared/infrastructure/http/auth';
import { ForgotPasswordUseCase } from '@iam/application/ports/inbound/authentication/forgot-password.use-case';
import { RefreshTokenUseCase } from '@iam/application/ports/inbound/authentication/refresh-token.use-case';
import { ResetPasswordUseCase } from '@iam/application/ports/inbound/authentication/reset-password.use-case';
import { SignInUseCase } from '@iam/application/ports/inbound/authentication/sign-in.use-case';
import { SignUpUseCase } from '@iam/application/ports/inbound/authentication/sign-up.use-case';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { SignInDto } from './dto/sign-in.dto';
import { SignUpDto } from './dto/sign-up.dto';

@Auth(AuthType.None)
@Controller('authentication')
export class AuthenticationController {
  constructor(
    private readonly signUpUseCase: SignUpUseCase,
    private readonly signInUseCase: SignInUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase,
    private readonly forgotPasswordUseCase: ForgotPasswordUseCase,
    private readonly resetPasswordUseCase: ResetPasswordUseCase,
  ) {}

  @Post('sign-up')
  signUp(@Body() dto: SignUpDto) {
    return this.signUpUseCase.execute({
      email: dto.email,
      password: dto.password,
      name: dto.name,
      lastname: dto.lastname,
      businessTaxId: dto.businessTaxId,
      legalName: dto.legalName,
      country: dto.country,
    });
  }

  @HttpCode(HttpStatus.OK)
  @Post('sign-in')
  signIn(@Body() dto: SignInDto) {
    return this.signInUseCase.execute({
      email: dto.email,
      password: dto.password,
    });
  }

  @HttpCode(HttpStatus.OK)
  @Post('refresh-tokens')
  refreshTokens(@Body() dto: RefreshTokenDto) {
    return this.refreshTokenUseCase.execute({ refreshToken: dto.refreshToken });
  }

  @Post('forgot-password')
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.forgotPasswordUseCase.execute({ email: dto.email });
  }

  @Post('reset-password')
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.resetPasswordUseCase.execute({
      token: dto.token,
      password: dto.password,
    });
  }
}
