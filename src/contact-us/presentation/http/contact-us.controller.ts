import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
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
import { CreateContactUsUseCase } from '@contact-us/application/ports/inbound/create-contact-us.use-case';
import { DeleteContactUsUseCase } from '@contact-us/application/ports/inbound/delete-contact-us.use-case';
import { DeleteManyContactUsUseCase } from '@contact-us/application/ports/inbound/delete-many-contact-us.use-case';
import { GetContactUsUseCase } from '@contact-us/application/ports/inbound/get-contact-us.use-case';
import { ListContactUsUseCase } from '@contact-us/application/ports/inbound/list-contact-us.use-case';
import { toContactUsResponse } from './dto/contact-us.response';
import { CreateContactUsDto } from './dto/create-contact-us.dto';
import { PaginationQueryContactUsDto } from './dto/pagination-query-contact-us.dto';

@Auth(AuthType.None)
@Controller('contact-us')
export class ContactUsController {
  constructor(
    private readonly createContactUsUseCase: CreateContactUsUseCase,
    private readonly listContactUsUseCase: ListContactUsUseCase,
    private readonly getContactUsUseCase: GetContactUsUseCase,
    private readonly deleteContactUsUseCase: DeleteContactUsUseCase,
    private readonly deleteManyContactUsUseCase: DeleteManyContactUsUseCase,
  ) {}

  @Post()
  async create(@Body() dto: CreateContactUsDto) {
    const view = await this.createContactUsUseCase.execute({
      name: dto.name,
      lastname: dto.lastname,
      countryId: dto.country,
      phoneCode: dto.phoneCode,
      phone: dto.phone,
      email: dto.email,
      message: dto.message,
      acceptPrivacyPolicies: dto.acceptPrivacyPolicies,
      receiveAdditionalInformation: dto.receiveAdditionalInformation,
    });
    return toContactUsResponse(view);
  }

  @Get()
  @Auth(AuthType.Bearer)
  @Roles(RoleEnum.Admin)
  async findAll(
    @Query() { page = 1, limit = 100 }: PaginationQueryContactUsDto,
  ) {
    const result = await this.listContactUsUseCase.execute({ page, limit });
    return { ...result, data: result.data.map(toContactUsResponse) };
  }

  @Get(':id')
  @Auth(AuthType.Bearer)
  @Roles(RoleEnum.Admin)
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return toContactUsResponse(await this.getContactUsUseCase.execute(id));
  }

  @Delete(':id')
  @Auth(AuthType.Bearer)
  @Roles(RoleEnum.Admin)
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @ActiveUser('sub') activeUserId: number,
  ) {
    await this.deleteContactUsUseCase.execute(id, activeUserId);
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
    await this.deleteManyContactUsUseCase.execute(dto.ids, activeUserId);
    return { message: 'Deleted Successfully', id: dto.ids };
  }
}
