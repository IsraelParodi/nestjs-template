import { Injectable } from '@nestjs/common';
import { PasswordHasher } from '@shared/application/ports';
import { User } from '@users/domain/entities/user';
import { RegisterUserDto, UserAccountDto, UsersApi } from '@users/public-api';
import { ChangePasswordUseCase } from './ports/inbound/users/change-password.use-case';
import { CreateUserUseCase } from './ports/inbound/users/create-user.use-case';
import { UserRepository } from './ports/outbound/user.repository';

/** Implementation of the module's public API. */
@Injectable()
export class UsersFacade implements UsersApi {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly changePasswordUseCase: ChangePasswordUseCase,
  ) {}

  exists(userId: number): Promise<boolean> {
    return this.userRepository.exists(userId);
  }

  async findById(userId: number): Promise<UserAccountDto | null> {
    const user = await this.userRepository.findById(userId);
    return user ? toAccount(user) : null;
  }

  async findByEmail(email: string): Promise<UserAccountDto | null> {
    const user = await this.userRepository.findByEmail(email);
    return user ? toAccount(user) : null;
  }

  async verifyCredentials(
    email: string,
    password: string,
  ): Promise<UserAccountDto | null> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) return null;

    const valid = await this.passwordHasher.compare(
      password,
      user.passwordHash,
    );
    return valid ? toAccount(user) : null;
  }

  async register(command: RegisterUserDto): Promise<{ id: number }> {
    const { user } = await this.createUserUseCase.execute(command);
    return { id: user.id };
  }

  changePassword(userId: number, newPassword: string): Promise<void> {
    return this.changePasswordUseCase.execute(userId, newPassword);
  }
}

function toAccount(user: User): UserAccountDto {
  return {
    id: user.id,
    email: user.email.getValue(),
    role: user.role && {
      id: user.role.id,
      name: user.role.name,
      description: user.role.description,
      permissions: user.role.permissions?.map(({ id, name }) => ({ id, name })),
    },
  };
}
