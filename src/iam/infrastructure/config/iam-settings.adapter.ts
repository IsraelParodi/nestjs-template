import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { IamSettings } from '@iam/application/ports/outbound/iam-settings.port';
import iamConfig from './iam.config';

@Injectable()
export class IamSettingsAdapter implements IamSettings {
  constructor(
    @Inject(iamConfig.KEY)
    private readonly config: ConfigType<typeof iamConfig>,
  ) {}

  get passwordResetUrl(): string {
    return this.config.passwordResetUrl;
  }

  get exposeResetToken(): boolean {
    return this.config.exposeResetToken;
  }

  get signUpRoleId(): number {
    return this.config.signUpRoleId;
  }
}
