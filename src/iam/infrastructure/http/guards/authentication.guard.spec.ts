import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { mockOf } from '@test/unit/mock';
import { AccessTokenGuard } from './access-token.guard';
import { AuthenticationGuard } from './authentication.guard';

describe('AuthenticationGuard', () => {
  const reflector = mockOf<Reflector>();
  const accessTokenGuard = mockOf<AccessTokenGuard>();
  const guard = new AuthenticationGuard(reflector, accessTokenGuard);
  const context = mockOf<ExecutionContext>();

  beforeEach(() => reflector.getAllAndOverride.mockReturnValue(undefined));

  it('requires a bearer token when the route declares no auth type', async () => {
    accessTokenGuard.canActivate.mockResolvedValue(true);
    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(accessTokenGuard.canActivate).toHaveBeenCalledWith(context);
  });

  it('propagates the access token rejection', async () => {
    const rejection = new UnauthorizedException('expired');
    accessTokenGuard.canActivate.mockRejectedValue(rejection);
    await expect(guard.canActivate(context)).rejects.toBe(rejection);
  });
});
