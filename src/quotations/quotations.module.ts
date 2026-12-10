import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocalitiesModule } from '@localities/localities.module';
import { ListOfValuesModule } from '@lov/lov.module';
// Inbound ports and use cases
import { CreateQuotationTransactionalUseCase } from './application/ports/inbound/create-quotation-transactional.use-case';
import { CreateQuotationUseCase } from './application/ports/inbound/create-quotation.use-case';
import { DeleteManyQuotationsUseCase } from './application/ports/inbound/delete-many-quotations.use-case';
import { DeleteQuotationUseCase } from './application/ports/inbound/delete-quotation.use-case';
import { GetQuotationUseCase } from './application/ports/inbound/get-quotation.use-case';
import { ListQuotationUseCase } from './application/ports/inbound/list-quotations.use-case';
import { UpdateQuotationUseCase } from './application/ports/inbound/update-quotation.use-case';
import { CreateQuotationTransactionalService } from './application/use-cases/create-quotation-transactional.service';
import { CreateQuotationService } from './application/use-cases/create-quotation.service';
import { DeleteManyQuotationService } from './application/use-cases/delete-many-quotations.service';
import { DeleteQuotationService } from './application/use-cases/delete-quotation.service';
import { GetQuotationService } from './application/use-cases/get-quotation.service';
import { ListQuotationsService } from './application/use-cases/list-quotations.service';
import { UpdateQuotationsService } from './application/use-cases/update-quotation.service';
import { QuotationViewAssembler } from './application/read-models/quotation-view.assembler';
import { QuotationReferencesValidator } from './application/services/quotation-references.validator';
// Outbound ports and adapters
import { Catalog } from './application/ports/outbound/catalog.port';
import { CountryCatalog } from './application/ports/outbound/country-catalog.port';
import { QuotationsRepository } from './application/ports/outbound/quotations.repository';
import { LocalitiesCountryCatalogAdapter } from './infrastructure/adapters/localities/localities-country-catalog.adapter';
import { LovCatalogAdapter } from './infrastructure/adapters/lov/lov-catalog.adapter';
import { QuotationsEntity } from './infrastructure/persistence/typeorm/entities/quotations.entity';
import { TypeOrmQuotationsRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-quotations.repository';
// Driving adapters
import { QuotationsController } from './presentation/http/quotations.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([QuotationsEntity]),
    LocalitiesModule,
    ListOfValuesModule,
  ],
  controllers: [QuotationsController],
  providers: [
    // Inbound ports (use cases)
    { provide: CreateQuotationUseCase, useClass: CreateQuotationService },
    {
      provide: CreateQuotationTransactionalUseCase,
      useClass: CreateQuotationTransactionalService,
    },
    { provide: UpdateQuotationUseCase, useClass: UpdateQuotationsService },
    { provide: GetQuotationUseCase, useClass: GetQuotationService },
    { provide: ListQuotationUseCase, useClass: ListQuotationsService },
    { provide: DeleteQuotationUseCase, useClass: DeleteQuotationService },
    {
      provide: DeleteManyQuotationsUseCase,
      useClass: DeleteManyQuotationService,
    },
    QuotationReferencesValidator,
    QuotationViewAssembler,
    // Outbound ports (driven adapters)
    { provide: QuotationsRepository, useClass: TypeOrmQuotationsRepository },
    { provide: Catalog, useClass: LovCatalogAdapter },
    { provide: CountryCatalog, useClass: LocalitiesCountryCatalogAdapter },
  ],
})
export class QuotationsModule {}
