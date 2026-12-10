import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '@users/users.module';
import { LovApi } from './public-api';
import { LovFacade } from './application/lov.facade';
// Inbound ports and use cases
import { CreateLovDetailUseCase } from './application/ports/inbound/create-lov-detail.use-case';
import { CreateLovUseCase } from './application/ports/inbound/create-lov.use-case';
import { DeleteLovDetailUseCase } from './application/ports/inbound/delete-lov-detail.use-case';
import { DeleteLovUseCase } from './application/ports/inbound/delete-lov.use-case';
import { GetLovUseCase } from './application/ports/inbound/get-lov.use-case';
import { ListLovUseCase } from './application/ports/inbound/list-lov.use-case';
import { UpdateLovDetailUseCase } from './application/ports/inbound/update-lov-detail.use-case';
import { UpdateLovUseCase } from './application/ports/inbound/update-lov.use-case';
import { CreateLovDetailService } from './application/use-cases/create-lov-detail.service';
import { CreateLovService } from './application/use-cases/create-lov.service';
import { DeleteLovDetailService } from './application/use-cases/delete-lov-detail.service';
import { DeleteLovService } from './application/use-cases/delete-lov.service';
import { GetLovService } from './application/use-cases/get-lov.service';
import { ListLovService } from './application/use-cases/list-lov.service';
import { UpdateLovDetailService } from './application/use-cases/update-lov-detail.service';
import { UpdateLovService } from './application/use-cases/update-lov.service';
// Outbound ports and adapters
import { ListOfValuesDetailRepository } from './application/ports/outbound/lov-detail.repository';
import { ListOfValuesRepository } from './application/ports/outbound/lov.repository';
import { UserDirectory } from './application/ports/outbound/user-directory.port';
import { UsersDirectoryAdapter } from './infrastructure/adapters/users/users-directory.adapter';
import { ListOfValuesDetailEntity } from './infrastructure/persistence/typeorm/entities/lov-detail.entity';
import { ListOfValuesEntity } from './infrastructure/persistence/typeorm/entities/lov.entity';
import { TypeOrmListOfValuesDetailRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-lov-detail.repository';
import { TypeOrmListOfValuesRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-lov.repository';
// Driving adapters
import { ListOfValuesController } from './presentation/http/lov.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([ListOfValuesEntity, ListOfValuesDetailEntity]),
    UsersModule,
  ],
  controllers: [ListOfValuesController],
  providers: [
    // Inbound ports (use cases)
    { provide: CreateLovUseCase, useClass: CreateLovService },
    { provide: ListLovUseCase, useClass: ListLovService },
    { provide: GetLovUseCase, useClass: GetLovService },
    { provide: UpdateLovUseCase, useClass: UpdateLovService },
    { provide: DeleteLovUseCase, useClass: DeleteLovService },
    { provide: CreateLovDetailUseCase, useClass: CreateLovDetailService },
    { provide: UpdateLovDetailUseCase, useClass: UpdateLovDetailService },
    { provide: DeleteLovDetailUseCase, useClass: DeleteLovDetailService },
    // Outbound ports (driven adapters)
    {
      provide: ListOfValuesRepository,
      useClass: TypeOrmListOfValuesRepository,
    },
    {
      provide: ListOfValuesDetailRepository,
      useClass: TypeOrmListOfValuesDetailRepository,
    },
    { provide: UserDirectory, useClass: UsersDirectoryAdapter },
    // Public API
    { provide: LovApi, useClass: LovFacade },
  ],
  // Only the public API leaves the module.
  exports: [LovApi],
})
export class ListOfValuesModule {}
