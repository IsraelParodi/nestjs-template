import { Controller, Get, HttpException, HttpStatus } from '@nestjs/common';
import { Auth, AuthType, RoleEnum, Roles } from '../auth';
import { AuthInspectorService } from './auth-inspector.service';

/** Diagnostic endpoints (kept under `/common` for backwards compatibility). */
@Controller('common')
@Auth(AuthType.Bearer)
export class DiagnosticsController {
  constructor(private readonly authInspectorService: AuthInspectorService) {}

  @Get('auth-inspector')
  getAuthMap() {
    return this.authInspectorService.getAuthMetadata();
  }

  @Get('/slow')
  @Roles(RoleEnum.Admin, RoleEnum.Customer)
  async getSlow() {
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }

  @Get('string-error')
  throwStringError() {
    throw new HttpException('Custom string error', HttpStatus.BAD_REQUEST);
  }
}
