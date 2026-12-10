import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { DomainError, ErrorKind } from '@shared/domain/errors';

const STATUS_BY_KIND: Record<ErrorKind, HttpStatus> = {
  NOT_FOUND: HttpStatus.NOT_FOUND,
  CONFLICT: HttpStatus.CONFLICT,
  VALIDATION: HttpStatus.BAD_REQUEST,
  UNAUTHORIZED: HttpStatus.UNAUTHORIZED,
  FORBIDDEN: HttpStatus.FORBIDDEN,
  UNEXPECTED: HttpStatus.INTERNAL_SERVER_ERROR,
};

const REASON_PHRASE: Partial<Record<HttpStatus, string>> = {
  [HttpStatus.BAD_REQUEST]: 'Bad Request',
  [HttpStatus.UNAUTHORIZED]: 'Unauthorized',
  [HttpStatus.FORBIDDEN]: 'Forbidden',
  [HttpStatus.NOT_FOUND]: 'Not Found',
  [HttpStatus.CONFLICT]: 'Conflict',
  [HttpStatus.INTERNAL_SERVER_ERROR]: 'Internal Server Error',
};

/**
 * Translates every error into the API error envelope.
 *
 * - `DomainError`s (thrown by domain/application code) are mapped by `kind`.
 * - `HttpException`s (thrown by guards, pipes, interceptors) pass through.
 * - Anything else is an unexpected 500.
 */
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const { status, error } = this.normalize(exception);

    if (status >= 500) {
      this.logger.error(
        `Unhandled exception at ${request.method} ${request.url}`,
        (exception as Error)?.stack,
      );
    } else {
      this.logger.warn(
        `Request error at ${request.method} ${request.url}: ${error?.message}`,
      );
    }

    return response.status(status).json({
      succeeded: false,
      message: 'Request failed',
      timestamp: new Date().toISOString(),
      error,
      path: request.url,
      payload: null,
    });
  }

  private normalize(exception: unknown): { status: number; error: any } {
    if (exception instanceof DomainError) {
      const status = STATUS_BY_KIND[exception.kind];
      return {
        status,
        error: {
          message: exception.message,
          error: exception.code ?? REASON_PHRASE[status],
          statusCode: status,
        },
      };
    }

    if (exception instanceof HttpException) {
      const res = exception.getResponse();
      return {
        status: exception.getStatus(),
        error: typeof res === 'string' ? { message: res } : res,
      };
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      error: {
        message: 'Internal server error',
        error: REASON_PHRASE[HttpStatus.INTERNAL_SERVER_ERROR],
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      },
    };
  }
}
