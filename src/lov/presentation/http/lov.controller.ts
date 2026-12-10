import {
  Body,
  Controller,
  Delete,
  Get,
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
import { PaginationQueryDto } from '@shared/infrastructure/http/dto';
import { CreateLovDetailUseCase } from '@lov/application/ports/inbound/create-lov-detail.use-case';
import { CreateLovUseCase } from '@lov/application/ports/inbound/create-lov.use-case';
import { DeleteLovDetailUseCase } from '@lov/application/ports/inbound/delete-lov-detail.use-case';
import { DeleteLovUseCase } from '@lov/application/ports/inbound/delete-lov.use-case';
import { GetLovUseCase } from '@lov/application/ports/inbound/get-lov.use-case';
import { ListLovUseCase } from '@lov/application/ports/inbound/list-lov.use-case';
import { UpdateLovDetailUseCase } from '@lov/application/ports/inbound/update-lov-detail.use-case';
import { UpdateLovUseCase } from '@lov/application/ports/inbound/update-lov.use-case';
import { CreateListOfValuesDetailDto } from './dto/create-lov-detail.dto';
import { CreateListOfValuesDto } from './dto/create-lov.dto';
import { UpdateListOfValuesDetailDto } from './dto/update-lov-detail.dto';
import { UpdateListOfValuesDto } from './dto/update-lov.dto';

@Controller('lov')
export class ListOfValuesController {
  constructor(
    private readonly createLovUseCase: CreateLovUseCase,
    private readonly listLovUseCase: ListLovUseCase,
    private readonly getLovUseCase: GetLovUseCase,
    private readonly updateLovUseCase: UpdateLovUseCase,
    private readonly deleteLovUseCase: DeleteLovUseCase,
    private readonly createLovDetailUseCase: CreateLovDetailUseCase,
    private readonly updateLovDetailUseCase: UpdateLovDetailUseCase,
    private readonly deleteLovDetailUseCase: DeleteLovDetailUseCase,
  ) {}

  @Auth(AuthType.Bearer)
  @Roles(RoleEnum.Admin)
  @Post()
  createLov(
    @Body() dto: CreateListOfValuesDto,
    @ActiveUser('sub') activeUserId: number,
  ) {
    return this.createLovUseCase.execute({
      key: dto.key,
      description: dto.description,
      createdBy: activeUserId,
    });
  }

  @Auth(AuthType.None)
  @Get()
  findAllLov(@Query() { page = 1, limit = 100 }: PaginationQueryDto) {
    return this.listLovUseCase.execute({ page, limit });
  }

  @Auth(AuthType.None)
  @Get(':key')
  findOneLov(@Param('key') key: string) {
    return this.getLovUseCase.execute(key);
  }

  @Auth(AuthType.Bearer)
  @Patch(':id')
  updateLov(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateListOfValuesDto,
    @ActiveUser('sub') activeUserId: number,
  ) {
    return this.updateLovUseCase.execute(id, {
      key: dto.key,
      description: dto.description,
      updatedBy: activeUserId,
    });
  }

  @Auth(AuthType.Bearer)
  @Delete(':id')
  async removeLov(@Param('id', ParseIntPipe) id: number) {
    await this.deleteLovUseCase.execute(id);
    return { message: 'Deleted Successfully', id };
  }

  @Auth(AuthType.Bearer)
  @Post(':key/details')
  createLovDetail(
    @Param('key') key: string,
    @Body() dto: CreateListOfValuesDetailDto,
    @ActiveUser('sub') activeUserId: number,
  ) {
    return this.createLovDetailUseCase.execute(key, {
      name: dto.name,
      detail: dto.detail,
      createdBy: activeUserId,
    });
  }

  @Auth(AuthType.Bearer)
  @Patch('details/:id')
  updateLovDetail(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateListOfValuesDetailDto,
    @ActiveUser('sub') activeUserId: number,
  ) {
    return this.updateLovDetailUseCase.execute(id, {
      name: dto.name,
      detail: dto.detail,
      updatedBy: activeUserId,
    });
  }

  @Auth(AuthType.Bearer)
  @Delete('details/:id')
  async removeLovDetail(@Param('id', ParseIntPipe) id: number) {
    await this.deleteLovDetailUseCase.execute(id);
    return { message: 'Deleted Successfully', id };
  }
}
