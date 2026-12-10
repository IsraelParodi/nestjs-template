import { UpdateComplaintCommand } from '@complains/application/commands/complaint.commands';
import { ComplaintView } from '@complains/application/read-models/complaint-view';

export abstract class UpdateComplainUseCase {
  abstract execute(
    id: number,
    command: UpdateComplaintCommand,
  ): Promise<ComplaintView>;
}
