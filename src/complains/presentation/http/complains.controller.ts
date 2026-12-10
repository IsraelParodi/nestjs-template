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
import { CreateComplainUseCase } from '@complains/application/ports/inbound/create-complain.use-case';
import { DeleteComplainUseCase } from '@complains/application/ports/inbound/delete-complain.use-case';
import { GetComplainUseCase } from '@complains/application/ports/inbound/get-complain.use-case';
import { ListComplainsUseCase } from '@complains/application/ports/inbound/list-complains.use-case';
import { UpdateComplainUseCase } from '@complains/application/ports/inbound/update-complain.use-case';
import { toComplaintResponse } from './dto/complaint.response';
import { CreateComplainsDto } from './dto/create-complains.dto';
import { UpdateComplainsDto } from './dto/update-complains.dto';

@Controller('complains')
export class ComplainsController {
  constructor(
    private readonly createComplainUseCase: CreateComplainUseCase,
    private readonly listComplainsUseCase: ListComplainsUseCase,
    private readonly getComplainUseCase: GetComplainUseCase,
    private readonly updateComplainUseCase: UpdateComplainUseCase,
    private readonly deleteComplainUseCase: DeleteComplainUseCase,
  ) {}

  @Auth(AuthType.None)
  @Post()
  async create(@Body() dto: CreateComplainsDto) {
    const view = await this.createComplainUseCase.execute({
      nationalTaxpayerRegistry: dto.nationalTaxpayerRegistry,
      companyName: dto.companyName,
      documentTypeId: dto.documentType,
      documentNumber: dto.documentNumber,
      complainerName: dto.complainerName,
      complainerAddress: dto.complainerAddress,
      complainerDistrict: dto.complainerDistrict,
      complainerPhone: dto.complainerPhone,
      complainerPhoneCode: dto.complainerPhoneCode,
      complainerEmail: dto.complainerEmail,
      complainerStateId: dto.complainerState,
      complainerCountryId: dto.complainerCountry,
      serviceTypeId: dto.serviceType,
      currencyId: dto.currency,
      amountComplained: dto.amountComplained,
      description: dto.description,
      typeId: dto.type,
      detail: dto.detail,
      request: dto.request,
      emailsCopied: dto.emailsCopied,
    });
    return toComplaintResponse(view);
  }

  @Auth(AuthType.Bearer)
  @Roles(RoleEnum.Admin)
  @Get()
  async findAll(@Query() { page = 1, limit = 100 }: PaginationQueryDto) {
    const result = await this.listComplainsUseCase.execute({ page, limit });
    return { ...result, data: result.data.map(toComplaintResponse) };
  }

  @Auth(AuthType.Bearer)
  @Roles(RoleEnum.Admin)
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return toComplaintResponse(await this.getComplainUseCase.execute(id));
  }

  @Auth(AuthType.Bearer)
  @Roles(RoleEnum.Admin)
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateComplainsDto,
    @ActiveUser('sub') activeUserId: number,
  ) {
    const { complainerCountry, complainerState, ...changes } = dto;
    const view = await this.updateComplainUseCase.execute(id, {
      changes: {
        ...changes,
        ...(complainerCountry && { complainerCountryId: complainerCountry }),
        ...(complainerState && { complainerStateId: complainerState }),
      },
      updatedBy: activeUserId,
    });
    return toComplaintResponse(view);
  }

  @Auth(AuthType.Bearer)
  @Roles(RoleEnum.Admin)
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.deleteComplainUseCase.execute(id);
    return { message: 'Deleted Successfully', id };
  }
}
