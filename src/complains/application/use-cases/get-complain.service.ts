import { Injectable } from '@nestjs/common';
import { ComplaintNotFoundError } from '@complains/domain/errors/complains.errors';
import { GetComplainUseCase } from '../ports/inbound/get-complain.use-case';
import { ComplainsRepository } from '../ports/outbound/complains.repository';
import { ComplaintView } from '../read-models/complaint-view';
import { ComplaintViewAssembler } from '../read-models/complaint-view.assembler';

@Injectable()
export class GetComplainService implements GetComplainUseCase {
  constructor(
    private readonly complainsRepository: ComplainsRepository,
    private readonly assembler: ComplaintViewAssembler,
  ) {}

  async execute(id: number): Promise<ComplaintView> {
    const complaint = await this.complainsRepository.findById(id);
    if (!complaint) throw new ComplaintNotFoundError(id);

    return this.assembler.toView(complaint);
  }
}
