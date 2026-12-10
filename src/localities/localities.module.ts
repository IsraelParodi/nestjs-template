import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocalitiesApi } from './public-api';
import { LocalitiesFacade } from './application/localities.facade';
import { GetCountryUseCase } from './application/ports/inbound/get-country.use-case';
import { GetStateUseCase } from './application/ports/inbound/get-state.use-case';
import { ListCountriesUseCase } from './application/ports/inbound/list-countries.use-case';
import { ListStatesByCountryUseCase } from './application/ports/inbound/list-states-by-country.use-case';
import { CountryRepository } from './application/ports/outbound/country.repository';
import { StateRepository } from './application/ports/outbound/state.repository';
import { GetCountryService } from './application/use-cases/get-country.service';
import { GetStateService } from './application/use-cases/get-state.service';
import { ListCountriesService } from './application/use-cases/list-countries.service';
import { ListStatesByCountryService } from './application/use-cases/list-states-by-country.service';
import { CountryEntity } from './infrastructure/persistence/typeorm/entities/country.entity';
import { StateEntity } from './infrastructure/persistence/typeorm/entities/state.entity';
import { TypeOrmCountryRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-country.repository';
import { TypeOrmStateRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-state.repository';
import { LocalitiesController } from './presentation/http/localities.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CountryEntity, StateEntity])],
  controllers: [LocalitiesController],
  providers: [
    // Inbound ports (use cases)
    { provide: GetCountryUseCase, useClass: GetCountryService },
    { provide: ListCountriesUseCase, useClass: ListCountriesService },
    { provide: GetStateUseCase, useClass: GetStateService },
    {
      provide: ListStatesByCountryUseCase,
      useClass: ListStatesByCountryService,
    },
    // Outbound ports (driven adapters)
    { provide: CountryRepository, useClass: TypeOrmCountryRepository },
    { provide: StateRepository, useClass: TypeOrmStateRepository },
    // Public API
    { provide: LocalitiesApi, useClass: LocalitiesFacade },
  ],
  // Only the public API leaves the module.
  exports: [LocalitiesApi],
})
export class LocalitiesModule {}
