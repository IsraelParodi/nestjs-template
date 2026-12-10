import { PartialType } from '@nestjs/mapped-types';
import { CreateQuotationsDto } from './create-quotations.dto';

export class UpdateQuotationsDto extends PartialType(CreateQuotationsDto) {}
