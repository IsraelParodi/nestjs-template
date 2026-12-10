import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ActiveUser,
  Auth,
  AuthType,
  RoleEnum,
  Roles,
} from '@shared/infrastructure/http/auth';
import { DeleteManyDto } from '@shared/infrastructure/http/dto';
import { CreateUserUseCase } from '@users/application/ports/inbound/users/create-user.use-case';
import { DeleteManyUsersUseCase } from '@users/application/ports/inbound/users/delete-many-users.use-case';
import { DeleteUserUseCase } from '@users/application/ports/inbound/users/delete-user.use-case';
import { GetUserUseCase } from '@users/application/ports/inbound/users/get-user.use-case';
import { ListUsersUseCase } from '@users/application/ports/inbound/users/list-users.use-case';
import { UpdateUserUseCase } from '@users/application/ports/inbound/users/update-user.use-case';
import { CreateUserDto } from './dto/users/create-user.dto';
import { PaginationQueryUsersDto } from './dto/users/pagination-query-users.dto';
import { UpdateUserDto } from './dto/users/update-user.dto';
import { UserResponseDto } from './dto/users/user.response.dto';

@Auth(AuthType.Bearer)
@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUserUseCase: GetUserUseCase,
    private readonly listUsersUseCase: ListUsersUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase,
    private readonly deleteManyUsersUseCase: DeleteManyUsersUseCase,
  ) {}

  @Roles(RoleEnum.Admin)
  @Post()
  async create(
    @Body() dto: CreateUserDto,
    @ActiveUser('sub') activeUserId: number,
  ) {
    const view = await this.createUserUseCase.execute({
      ...dto,
      createdBy: activeUserId,
    });
    return new UserResponseDto(view);
  }

  @Get()
  async findAll(
    @Query() { page = 1, limit = 10, ...filters }: PaginationQueryUsersDto,
  ) {
    const result = await this.listUsersUseCase.execute({
      page,
      limit,
      name: filters?.name,
      lastname: filters?.lastname,
      roleId: Number(filters?.roleId),
    });

    return {
      ...result,
      data: result.data.map((view) => new UserResponseDto(view)),
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return new UserResponseDto(await this.getUserUseCase.execute(id));
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
    @ActiveUser('sub') activeUserId: number,
  ) {
    const view = await this.updateUserUseCase.execute(id, {
      ...dto,
      updatedBy: activeUserId,
    });
    return new UserResponseDto(view);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.deleteUserUseCase.execute(id);
    return { message: 'Deleted Successfully', id };
  }

  @Roles(RoleEnum.Admin)
  @Post('massive-delete')
  @HttpCode(HttpStatus.OK)
  async removeMany(@Body() dto: DeleteManyDto) {
    await this.deleteManyUsersUseCase.execute(dto.ids);
    return { message: 'Deleted Successfully', ids: dto.ids };
  }
}
