import { Global, MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_FILTER, DiscoveryModule } from '@nestjs/core';
import { EventBus } from './application/events';
import { PasswordHasher, UnitOfWork } from './application/ports';
import { InProcessEventBus } from './infrastructure/events/in-process-event-bus';
import { BcryptPasswordHasher } from './infrastructure/hashing/bcrypt-password-hasher';
import { TypeOrmTransactionContext } from './infrastructure/persistence/typeorm/transaction-context';
import { TypeOrmUnitOfWork } from './infrastructure/persistence/typeorm/typeorm-unit-of-work';
import { GlobalExceptionFilter } from './infrastructure/http/filters/global-exception.filter';
import { LoggingMiddleware } from './infrastructure/http/middleware/logging.middleware';
import { AuthInspectorService } from './infrastructure/http/diagnostics/auth-inspector.service';
import { DiagnosticsController } from './infrastructure/http/diagnostics/diagnostics.controller';

/**
 * Shared kernel: technical capabilities that every module may depend on.
 * It must never depend on a business module.
 */
@Global()
@Module({
  imports: [DiscoveryModule],
  controllers: [DiagnosticsController],
  providers: [
    { provide: EventBus, useClass: InProcessEventBus },
    { provide: UnitOfWork, useClass: TypeOrmUnitOfWork },
    { provide: PasswordHasher, useClass: BcryptPasswordHasher },
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
    TypeOrmTransactionContext,
    AuthInspectorService,
  ],
  exports: [EventBus, UnitOfWork, PasswordHasher, TypeOrmTransactionContext],
})
export class SharedModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware).forRoutes('*');
  }
}
