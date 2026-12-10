import { Controller, Get } from '@nestjs/common';
import { DiscoveryService, MetadataScanner, Reflector } from '@nestjs/core';
import { mockOf } from '@test/unit/mock';
import { Auth, AuthType } from '../auth';
import { AuthInspectorService } from './auth-inspector.service';

@Auth(AuthType.Bearer)
@Controller('private')
class PrivateController {
  @Get()
  list() {}

  @Auth(AuthType.None)
  @Get('open')
  open() {}
}

@Auth(AuthType.Bearer)
@Controller('only-private')
class OnlyPrivateController {
  @Get('/')
  list() {}
}

describe('AuthInspectorService', () => {
  const inspect = (controllers: object[]) => {
    const discovery = mockOf<DiscoveryService>();
    discovery.getControllers.mockReturnValue(
      controllers.map((instance) => ({ instance })) as any,
    );
    return new AuthInspectorService(
      discovery,
      new Reflector(),
      new MetadataScanner(),
    ).getAuthMetadata();
  };

  it('lets a method opt out of the class-level bearer auth', () => {
    const [publicGroup] = inspect([new PrivateController()]);
    expect(publicGroup).toMatchObject({
      type: 'public',
      categories: [
        { role: 'none', endpoints: [{ path: '/private/open', auth: 'None' }] },
      ],
    });
  });

  it('omits groups without endpoints', () => {
    expect(inspect([new OnlyPrivateController()])).toEqual([
      expect.objectContaining({ type: 'protected', totalCount: 1 }),
    ]);
  });
});
