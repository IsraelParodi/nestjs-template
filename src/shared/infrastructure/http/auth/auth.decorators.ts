import {
  createParamDecorator,
  ExecutionContext,
  SetMetadata,
} from '@nestjs/common';
import { AuthType } from './auth-type.enum';
import { RoleEnum } from './role.enum';
import { AuthenticatedUser, REQUEST_USER_KEY } from './authenticated-user';

export const AUTH_TYPE_KEY = 'authType';
export const ROLES_KEY = 'roles';
export const PERMISSIONS_KEY = 'permissions';

export const Auth = (...authTypes: AuthType[]) =>
  SetMetadata(AUTH_TYPE_KEY, authTypes);

export const Roles = (...roles: RoleEnum[]) => SetMetadata(ROLES_KEY, roles);

export const Permissions = (...permissions: string[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);

export const ActiveUser = createParamDecorator(
  (field: keyof AuthenticatedUser | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user: AuthenticatedUser | undefined = request[REQUEST_USER_KEY];
    return field ? user?.[field] : user;
  },
);
