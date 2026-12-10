import { Injectable } from '@nestjs/common';
import { DeleteComplainUseCase } from '../ports/inbound/delete-complain.use-case';
import { ComplainsRepository } from '../ports/outbound/complains.repository';

@Injectable()
export class DeleteComplainService implements DeleteComplainUseCase {
  constructor(private readonly complainsRepository: ComplainsRepository) {}

  execute(id: number): Promise<void> {
    return this.complainsRepository.delete(id);
  }
}
