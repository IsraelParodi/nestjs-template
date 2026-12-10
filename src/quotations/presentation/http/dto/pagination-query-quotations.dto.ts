import { IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '@shared/infrastructure/http/dto';

export class PaginationQueryQuotationsDto extends PaginationQueryDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  lastname?: string;
}
