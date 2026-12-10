import { ComplaintView } from '@complains/application/read-models/complaint-view';

export abstract class GetComplainUseCase {
  abstract execute(id: number): Promise<ComplaintView>;
}
