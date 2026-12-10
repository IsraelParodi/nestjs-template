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
import { CreateQuotationCommand } from '@quotations/application/commands/quotation.commands';
import { CreateQuotationTransactionalUseCase } from '@quotations/application/ports/inbound/create-quotation-transactional.use-case';
import { CreateQuotationUseCase } from '@quotations/application/ports/inbound/create-quotation.use-case';
import { DeleteManyQuotationsUseCase } from '@quotations/application/ports/inbound/delete-many-quotations.use-case';
import { DeleteQuotationUseCase } from '@quotations/application/ports/inbound/delete-quotation.use-case';
import { GetQuotationUseCase } from '@quotations/application/ports/inbound/get-quotation.use-case';
import { ListQuotationUseCase } from '@quotations/application/ports/inbound/list-quotations.use-case';
import { UpdateQuotationUseCase } from '@quotations/application/ports/inbound/update-quotation.use-case';
import { CreateQuotationsDto } from './dto/create-quotations.dto';
import { PaginationQueryQuotationsDto } from './dto/pagination-query-quotations.dto';
import { toQuotationResponse } from './dto/quotation.response';
import { UpdateQuotationsDto } from './dto/update-quotations.dto';

@Auth(AuthType.None)
@Controller('quotations')
export class QuotationsController {
  constructor(
    private readonly createQuotationUseCase: CreateQuotationUseCase,
    private readonly createQuotationTransactionalUseCase: CreateQuotationTransactionalUseCase,
    private readonly deleteManyQuotationsUseCase: DeleteManyQuotationsUseCase,
    private readonly deleteQuotationUseCase: DeleteQuotationUseCase,
    private readonly getQuotationUseCase: GetQuotationUseCase,
    private readonly listQuotationUseCase: ListQuotationUseCase,
    private readonly updateQuotationUseCase: UpdateQuotationUseCase,
  ) {}

  @Post()
  async createTransactional(
    @Body() dto: CreateQuotationsDto,
    @ActiveUser('sub') activeUserId?: number,
  ) {
    return toQuotationResponse(
      await this.createQuotationTransactionalUseCase.execute(
        toCreateCommand(dto, activeUserId),
      ),
    );
  }

  @Post('create-without-transaction')
  async createWithoutTransaction(
    @Body() dto: CreateQuotationsDto,
    @ActiveUser('sub') activeUserId?: number,
  ) {
    return toQuotationResponse(
      await this.createQuotationUseCase.execute(
        toCreateCommand(dto, activeUserId),
      ),
    );
  }

  @Get()
  async findAll(
    @Query()
    { page = 1, limit = 100, name, lastname }: PaginationQueryQuotationsDto,
  ) {
    const result = await this.listQuotationUseCase.execute({
      page,
      limit,
      name,
      lastname,
    });
    return { ...result, data: result.data.map(toQuotationResponse) };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return toQuotationResponse(await this.getQuotationUseCase.execute(id));
  }

  @Auth(AuthType.Bearer)
  @Roles(RoleEnum.Admin)
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() { country, ...changes }: UpdateQuotationsDto,
    @ActiveUser('sub') activeUserId: number,
  ) {
    const view = await this.updateQuotationUseCase.execute(id, {
      ...changes,
      ...(country !== undefined && { countryId: country }),
      updatedBy: activeUserId,
    });
    return toQuotationResponse(view);
  }

  @Auth(AuthType.Bearer)
  @Roles(RoleEnum.Admin)
  @Delete(':id')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @ActiveUser('sub') activeUserId: number,
  ) {
    await this.deleteQuotationUseCase.execute(id, activeUserId);
    return { message: 'Deleted Successfully', id };
  }

  @Post('massive-delete')
  @Auth(AuthType.Bearer)
  @Roles(RoleEnum.Admin)
  @HttpCode(HttpStatus.OK)
  async removeMany(
    @Body() dto: DeleteManyDto,
    @ActiveUser('sub') activeUserId: number,
  ) {
    await this.deleteManyQuotationsUseCase.execute(dto.ids, activeUserId);
    return { message: 'Deleted Successfully', id: dto.ids };
  }
}

const toCreateCommand = (
  { country, ...data }: CreateQuotationsDto,
  createdBy?: number,
): CreateQuotationCommand => ({ ...data, countryId: country, createdBy });
