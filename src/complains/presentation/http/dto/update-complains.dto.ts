import { PartialType } from '@nestjs/mapped-types';
import { CreateComplainsDto } from './create-complains.dto';

export class UpdateComplainsDto extends PartialType(CreateComplainsDto) {}
