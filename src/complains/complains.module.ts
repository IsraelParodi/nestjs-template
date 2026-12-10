import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocalitiesModule } from '@localities/localities.module';
import { ListOfValuesModule } from '@lov/lov.module';
// Inbound ports and use cases
import { CreateComplainUseCase } from './application/ports/inbound/create-complain.use-case';
import { DeleteComplainUseCase } from './application/ports/inbound/delete-complain.use-case';
import { GetComplainUseCase } from './application/ports/inbound/get-complain.use-case';
import { ListComplainsUseCase } from './application/ports/inbound/list-complains.use-case';
import { UpdateComplainUseCase } from './application/ports/inbound/update-complain.use-case';
import { CreateComplainService } from './application/use-cases/create-complain.service';
import { DeleteComplainService } from './application/use-cases/delete-complain.service';
import { GetComplainService } from './application/use-cases/get-complain.service';
import { ListComplainService } from './application/use-cases/list-complains.service';
import { UpdateComplainService } from './application/use-cases/update-complain.service';
import { ComplaintViewAssembler } from './application/read-models/complaint-view.assembler';
// Outbound ports and adapters
import { Catalog } from './application/ports/outbound/catalog.port';
import { ComplainsRepository } from './application/ports/outbound/complains.repository';
import { Locations } from './application/ports/outbound/locations.port';
import { LocalitiesLocationsAdapter } from './infrastructure/adapters/localities/localities-locations.adapter';
import { LovCatalogAdapter } from './infrastructure/adapters/lov/lov-catalog.adapter';
import { ComplainsEntity } from './infrastructure/persistence/typeorm/entities/complains.entity';
import { TypeOrmComplainsRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-complains.repository';
// Driving adapters
import { ComplainsController } from './presentation/http/complains.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([ComplainsEntity]),
    LocalitiesModule,
    ListOfValuesModule,
  ],
  controllers: [ComplainsController],
  providers: [
    // Inbound ports (use cases)
    { provide: CreateComplainUseCase, useClass: CreateComplainService },
    { provide: DeleteComplainUseCase, useClass: DeleteComplainService },
    { provide: GetComplainUseCase, useClass: GetComplainService },
    { provide: ListComplainsUseCase, useClass: ListComplainService },
    { provide: UpdateComplainUseCase, useClass: UpdateComplainService },
    ComplaintViewAssembler,
    // Outbound ports (driven adapters)
    { provide: ComplainsRepository, useClass: TypeOrmComplainsRepository },
    { provide: Catalog, useClass: LovCatalogAdapter },
    { provide: Locations, useClass: LocalitiesLocationsAdapter },
  ],
})
export class ComplainsModule {}
