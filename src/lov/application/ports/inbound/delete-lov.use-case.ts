export abstract class DeleteLovUseCase {
  abstract execute(id: number): Promise<void>;
}
