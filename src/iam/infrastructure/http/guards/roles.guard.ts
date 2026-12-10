import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import {
  AuthenticatedUser,
  REQUEST_USER_KEY,
  ROLES_KEY,
  RoleEnum,
} from '@shared/infrastructure/http/auth';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const contextRoles = this.reflector.getAllAndOverride<RoleEnum[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!contextRoles) {
      return true;
    }

    const user: AuthenticatedUser = context.switchToHttp().getRequest()[
      REQUEST_USER_KEY
    ];

    const allowed = contextRoles.includes(user.role?.name as RoleEnum);

    if (!allowed) {
      throw new ForbiddenException('No cuenta con permisos para acceder');
    }

    return allowed;
  }
}
