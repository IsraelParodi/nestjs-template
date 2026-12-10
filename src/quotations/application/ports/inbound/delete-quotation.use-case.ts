export abstract class DeleteQuotationUseCase {
  abstract execute(id: number, deletedBy: number): Promise<void>;
}
