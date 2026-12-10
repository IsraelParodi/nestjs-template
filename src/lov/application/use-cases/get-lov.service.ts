import { Injectable } from '@nestjs/common';
import { ListOfValues } from '@lov/domain/entities/lov';
import { LovNotFoundError } from '@lov/domain/errors/lov.errors';
import { GetLovUseCase } from '../ports/inbound/get-lov.use-case';
import { ListOfValuesRepository } from '../ports/outbound/lov.repository';

@Injectable()
export class GetLovService implements GetLovUseCase {
  constructor(
    private readonly listOfValuesRepository: ListOfValuesRepository,
  ) {}

  async execute(key: string): Promise<ListOfValues> {
    const lov = await this.listOfValuesRepository.findByKey(key);
    if (!lov) throw LovNotFoundError.withKey(key);

    return lov;
  }
}
