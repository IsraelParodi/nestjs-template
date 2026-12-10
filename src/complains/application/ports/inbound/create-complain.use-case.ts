import { FileComplaintCommand } from '@complains/application/commands/complaint.commands';
import { ComplaintView } from '@complains/application/read-models/complaint-view';

export abstract class CreateComplainUseCase {
  abstract execute(command: FileComplaintCommand): Promise<ComplaintView>;
}
