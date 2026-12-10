import { PaginationQueryDto } from '@shared/infrastructure/http/dto';
import { IsNumberString, IsOptional, IsString } from 'class-validator';

export class PaginationQueryUsersDto extends PaginationQueryDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  lastname?: string;

  @IsOptional()
  @IsNumberString()
  roleId?: string;
}
