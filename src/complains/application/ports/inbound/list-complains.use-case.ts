import { PageRequest, PaginatedResult } from '@shared/application/pagination';
import { ComplaintView } from '@complains/application/read-models/complaint-view';

export abstract class ListComplainsUseCase {
  abstract execute(query: PageRequest): Promise<PaginatedResult<ComplaintView>>;
}
