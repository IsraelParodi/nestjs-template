import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  Auth,
  AuthType,
  RoleEnum,
  Roles,
} from '@shared/infrastructure/http/auth';
import { PaginationQueryDto } from '@shared/infrastructure/http/dto';
import { CreateRoleUseCase } from '@users/application/ports/inbound/roles/create-role.use-case';
import { DeleteRoleUseCase } from '@users/application/ports/inbound/roles/delete-role.use-case';
import { GetRoleUseCase } from '@users/application/ports/inbound/roles/get-role.use-case';
import { ListRolesUseCase } from '@users/application/ports/inbound/roles/list-roles.use-case';
import { UpdateRoleUseCase } from '@users/application/ports/inbound/roles/update-role.use-case';
import { CreateRoleDto } from './dto/roles/create-role.dto';
import { UpdateRoleDto } from './dto/roles/update-role.dto';

@Auth(AuthType.Bearer)
@Roles(RoleEnum.Admin)
@Controller('roles')
export class RolesController {
  constructor(
    private readonly createRoleUseCase: CreateRoleUseCase,
    private readonly listRolesUseCase: ListRolesUseCase,
    private readonly getRoleUseCase: GetRoleUseCase,
    private readonly updateRoleUseCase: UpdateRoleUseCase,
    private readonly deleteRoleUseCase: DeleteRoleUseCase,
  ) {}

  @Post()
  create(@Body() dto: CreateRoleDto) {
    return this.createRoleUseCase.execute({
      name: dto.name,
      description: dto.description,
      permissions: dto.permissions,
    });
  }

  @Get()
  findAll(@Query() { page = 1, limit = 10 }: PaginationQueryDto) {
    return this.listRolesUseCase.execute({ page, limit });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getRoleUseCase.execute(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateRoleDto) {
    return this.updateRoleUseCase.execute(+id, {
      name: dto.name,
      description: dto.description,
      permissions: dto.permissions,
    });
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.deleteRoleUseCase.execute(+id);
    return { message: 'Deleted Successfully', id: +id };
  }
}
