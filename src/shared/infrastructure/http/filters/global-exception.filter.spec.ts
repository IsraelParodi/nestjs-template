import { ArgumentsHost } from '@nestjs/common';
import { GlobalExceptionFilter } from './global-exception.filter';

describe('GlobalExceptionFilter', () => {
  it('hides unexpected errors behind a generic 500', () => {
    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });
    const host = {
      switchToHttp: () => ({
        getResponse: () => ({ status }),
        getRequest: () => ({ method: 'GET', url: '/boom' }),
      }),
    } as unknown as ArgumentsHost;

    new GlobalExceptionFilter().catch(new Error('db password leaked'), host);

    expect(status).toHaveBeenCalledWith(500);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        error: {
          message: 'Internal server error',
          error: 'Internal Server Error',
          statusCode: 500,
        },
      }),
    );
  });
});
