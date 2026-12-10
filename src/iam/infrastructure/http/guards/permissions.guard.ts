import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import {
  AuthenticatedUser,
  PERMISSIONS_KEY,
  REQUEST_USER_KEY,
} from '@shared/infrastructure/http/auth';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const contextPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!contextPermissions) {
      return true;
    }
    const user: AuthenticatedUser = context.switchToHttp().getRequest()[
      REQUEST_USER_KEY
    ];

    return contextPermissions.every((permission) =>
      user.role.permissions?.some(
        (rolePermission) => rolePermission.name === permission,
      ),
    );
  }
}
