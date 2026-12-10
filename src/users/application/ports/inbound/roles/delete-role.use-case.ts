export abstract class DeleteRoleUseCase {
  abstract execute(id: number): Promise<void>;
}
