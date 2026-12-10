import { Injectable } from '@nestjs/common';
import { userReference } from '@shared/domain/user-reference';
import { ComplaintNotFoundError } from '@complains/domain/errors/complains.errors';
import { UpdateComplaintCommand } from '../commands/complaint.commands';
import { UpdateComplainUseCase } from '../ports/inbound/update-complain.use-case';
import { ComplainsRepository } from '../ports/outbound/complains.repository';
import { ComplaintView } from '../read-models/complaint-view';
import { ComplaintViewAssembler } from '../read-models/complaint-view.assembler';

@Injectable()
export class UpdateComplainService implements UpdateComplainUseCase {
  constructor(
    private readonly complainsRepository: ComplainsRepository,
    private readonly assembler: ComplaintViewAssembler,
  ) {}

  async execute(
    id: number,
    { changes, updatedBy }: UpdateComplaintCommand,
  ): Promise<ComplaintView> {
    const complaint = await this.complainsRepository.findById(id);
    if (!complaint) throw new ComplaintNotFoundError(id);

    Object.assign(complaint, changes);
    complaint.updatedBy = userReference(updatedBy);

    await this.complainsRepository.save(complaint);
    return this.assembler.toView(complaint);
  }
}
