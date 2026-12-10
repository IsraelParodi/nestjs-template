export abstract class DeleteLovDetailUseCase {
  abstract execute(id: number): Promise<void>;
}
