import { ForbiddenError, UnauthorizedError } from './domain.error';

describe('Domain errors', () => {
  it('ForbiddenError defaults its message and keeps an optional code', () => {
    expect(new ForbiddenError()).toMatchObject({
      kind: 'FORBIDDEN',
      message: 'Forbidden',
      name: 'ForbiddenError',
    });
    expect(new ForbiddenError('No access', 'NO_ACCESS').code).toBe('NO_ACCESS');
  });

  it('UnauthorizedError defaults its message', () => {
    expect(new UnauthorizedError().message).toBe('Unauthorized');
  });
});
