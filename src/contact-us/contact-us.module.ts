import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocalitiesModule } from '@localities/localities.module';
// Inbound ports and use cases
import { CreateContactUsUseCase } from './application/ports/inbound/create-contact-us.use-case';
import { DeleteContactUsUseCase } from './application/ports/inbound/delete-contact-us.use-case';
import { DeleteManyContactUsUseCase } from './application/ports/inbound/delete-many-contact-us.use-case';
import { GetContactUsUseCase } from './application/ports/inbound/get-contact-us.use-case';
import { ListContactUsUseCase } from './application/ports/inbound/list-contact-us.use-case';
import { CreateContactUsService } from './application/use-cases/create-contact-us.service';
import { DeleteContactUsService } from './application/use-cases/delete-contact-us.service';
import { DeleteManyContactUsService } from './application/use-cases/delete-many-contact-us.service';
import { GetContactUsService } from './application/use-cases/get-contact-us.service';
import { ListContactUsService } from './application/use-cases/list-contact-us.service';
import { ContactUsViewAssembler } from './application/read-models/contact-us-view.assembler';
// Outbound ports and adapters
import { ContactUsRepository } from './application/ports/outbound/contact-us.repository';
import { CountryCatalog } from './application/ports/outbound/country-catalog.port';
import { LocalitiesCountryCatalogAdapter } from './infrastructure/adapters/localities/localities-country-catalog.adapter';
import { ContactUsEntity } from './infrastructure/persistence/typeorm/entities/contact-us.entity';
import { TypeOrmContactUsRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-contact-us.repository';
// Driving adapters
import { ContactUsController } from './presentation/http/contact-us.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ContactUsEntity]), LocalitiesModule],
  controllers: [ContactUsController],
  providers: [
    // Inbound ports (use cases)
    { provide: CreateContactUsUseCase, useClass: CreateContactUsService },
    { provide: GetContactUsUseCase, useClass: GetContactUsService },
    { provide: ListContactUsUseCase, useClass: ListContactUsService },
    { provide: DeleteContactUsUseCase, useClass: DeleteContactUsService },
    {
      provide: DeleteManyContactUsUseCase,
      useClass: DeleteManyContactUsService,
    },
    ContactUsViewAssembler,
    // Outbound ports (driven adapters)
    { provide: ContactUsRepository, useClass: TypeOrmContactUsRepository },
    { provide: CountryCatalog, useClass: LocalitiesCountryCatalogAdapter },
  ],
})
export class ContactUsModule {}
