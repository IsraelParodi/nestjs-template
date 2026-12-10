import { PaginationQueryDto } from '@shared/infrastructure/http/dto';
import { IsOptional, IsString } from 'class-validator';

export class PaginationQueryContactUsDto extends PaginationQueryDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  lastname?: string;
}
