import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocalitiesModule } from '@localities/localities.module';
import { UsersApi } from './public-api';
import { UsersFacade } from './application/users.facade';
import { UserViewAssembler } from './application/read-models/user-view.assembler';
// Inbound ports
import { ChangePasswordUseCase } from './application/ports/inbound/users/change-password.use-case';
import { CreateUserUseCase } from './application/ports/inbound/users/create-user.use-case';
import { DeleteManyUsersUseCase } from './application/ports/inbound/users/delete-many-users.use-case';
import { DeleteUserUseCase } from './application/ports/inbound/users/delete-user.use-case';
import { GetUserUseCase } from './application/ports/inbound/users/get-user.use-case';
import { ListUsersUseCase } from './application/ports/inbound/users/list-users.use-case';
import { UpdateUserUseCase } from './application/ports/inbound/users/update-user.use-case';
import { CreateRoleUseCase } from './application/ports/inbound/roles/create-role.use-case';
import { DeleteRoleUseCase } from './application/ports/inbound/roles/delete-role.use-case';
import { GetRoleUseCase } from './application/ports/inbound/roles/get-role.use-case';
import { ListRolesUseCase } from './application/ports/inbound/roles/list-roles.use-case';
import { UpdateRoleUseCase } from './application/ports/inbound/roles/update-role.use-case';
// Use cases
import { ChangePasswordService } from './application/use-cases/users/change-password.service';
import { CreateUserService } from './application/use-cases/users/create-user.service';
import { DeleteManyUsersService } from './application/use-cases/users/delete-many-users.service';
import { DeleteUserService } from './application/use-cases/users/delete-user.service';
import { GetUserService } from './application/use-cases/users/get-user.service';
import { ListUsersService } from './application/use-cases/users/list-users.service';
import { UpdateUserService } from './application/use-cases/users/update-user.service';
import { CreateRoleService } from './application/use-cases/roles/create-role.service';
import { DeleteRoleService } from './application/use-cases/roles/delete-role.service';
import { GetRoleService } from './application/use-cases/roles/get-role.service';
import { ListRolesService } from './application/use-cases/roles/list-roles.service';
import { UpdateRoleService } from './application/use-cases/roles/update-role.service';
// Outbound ports and adapters
import { CountryCatalog } from './application/ports/outbound/country-catalog.port';
import { RoleRepository } from './application/ports/outbound/role.repository';
import { UserRepository } from './application/ports/outbound/user.repository';
import { LocalitiesCountryCatalogAdapter } from './infrastructure/adapters/localities/localities-country-catalog.adapter';
import { PermissionEntity } from './infrastructure/persistence/typeorm/entities/permission.entity';
import { RoleEntity } from './infrastructure/persistence/typeorm/entities/role.entity';
import { UserEntity } from './infrastructure/persistence/typeorm/entities/user.entity';
import { TypeOrmRoleRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-role.repository';
import { TypeOrmUserRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-user.repository';
// Driving adapters
import { RolesController } from './presentation/http/roles.controller';
import { UsersController } from './presentation/http/users.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, RoleEntity, PermissionEntity]),
    LocalitiesModule,
  ],
  controllers: [UsersController, RolesController],
  providers: [
    // Inbound ports (use cases)
    { provide: CreateUserUseCase, useClass: CreateUserService },
    { provide: GetUserUseCase, useClass: GetUserService },
    { provide: ListUsersUseCase, useClass: ListUsersService },
    { provide: UpdateUserUseCase, useClass: UpdateUserService },
    { provide: DeleteUserUseCase, useClass: DeleteUserService },
    { provide: DeleteManyUsersUseCase, useClass: DeleteManyUsersService },
    { provide: ChangePasswordUseCase, useClass: ChangePasswordService },
    { provide: CreateRoleUseCase, useClass: CreateRoleService },
    { provide: GetRoleUseCase, useClass: GetRoleService },
    { provide: ListRolesUseCase, useClass: ListRolesService },
    { provide: UpdateRoleUseCase, useClass: UpdateRoleService },
    { provide: DeleteRoleUseCase, useClass: DeleteRoleService },
    UserViewAssembler,
    // Outbound ports (driven adapters)
    { provide: UserRepository, useClass: TypeOrmUserRepository },
    { provide: RoleRepository, useClass: TypeOrmRoleRepository },
    { provide: CountryCatalog, useClass: LocalitiesCountryCatalogAdapter },
    // Public API
    { provide: UsersApi, useClass: UsersFacade },
  ],
  // Only the public API leaves the module.
  exports: [UsersApi],
})
export class UsersModule {}
