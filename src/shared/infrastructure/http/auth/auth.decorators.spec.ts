import { ExecutionContext } from '@nestjs/common';
import { ROUTE_ARGS_METADATA } from '@nestjs/common/constants';
import { ActiveUser } from './auth.decorators';
import { REQUEST_USER_KEY } from './authenticated-user';

function factoryOf(decorator: () => ParameterDecorator) {
  class Target {
    handler(@decorator() _value: unknown) {}
  }
  const args = Reflect.getMetadata(ROUTE_ARGS_METADATA, Target, 'handler');
  return args[Object.keys(args)[0]].factory;
}

describe('@ActiveUser', () => {
  const user = { sub: 1, email: 'a@b.c', role: { id: 1, name: 'admin' } };
  const context = {
    switchToHttp: () => ({ getRequest: () => ({ [REQUEST_USER_KEY]: user }) }),
  } as unknown as ExecutionContext;
  const factory = factoryOf(ActiveUser);

  it('returns the whole authenticated user without a field', () => {
    expect(factory(undefined, context)).toBe(user);
  });

  it('returns a single claim when a field is given', () => {
    expect(factory('sub', context)).toBe(1);
  });
});
