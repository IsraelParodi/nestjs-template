export abstract class DeleteUserUseCase {
  abstract execute(id: number): Promise<void>;
}
