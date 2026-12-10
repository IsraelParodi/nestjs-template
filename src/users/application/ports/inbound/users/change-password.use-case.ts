export abstract class ChangePasswordUseCase {
  abstract execute(userId: number, newPassword: string): Promise<void>;
}
