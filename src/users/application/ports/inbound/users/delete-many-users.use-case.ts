export abstract class DeleteManyUsersUseCase {
  abstract execute(ids: number[]): Promise<void>;
}
