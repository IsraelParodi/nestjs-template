import { Injectable } from '@nestjs/common';
import { ListOfValuesDetail } from '@lov/domain/entities/lov-detail';
import { LovApi, LovValueDto } from '@lov/public-api';
import { ListOfValuesRepository } from './ports/outbound/lov.repository';

/** Implementation of the module's public API. */
@Injectable()
export class LovFacade implements LovApi {
  constructor(
    private readonly listOfValuesRepository: ListOfValuesRepository,
  ) {}

  findValueById(key: string, valueId: number): Promise<LovValueDto | null> {
    return this.findValue(key, (value) => value.id === valueId);
  }

  findValueByName(key: string, name: string): Promise<LovValueDto | null> {
    return this.findValue(key, (value) => value.name === name);
  }

  private async findValue(
    key: string,
    predicate: (value: ListOfValuesDetail) => boolean,
  ): Promise<LovValueDto | null> {
    const lov = await this.listOfValuesRepository.findByKey(key);
    const value = lov?.values?.find(predicate);

    return value
      ? { id: value.id, name: value.name, detail: value.detail }
      : null;
  }
}
