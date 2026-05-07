import { PartialType } from '@nestjs/mapped-types';
import { OmitType } from '@nestjs/swagger';
import { CreateScreenDto } from './create-screen.dto';

export class UpdateScreenDto extends PartialType(
  OmitType(CreateScreenDto, ['parentId', 'permissions'])
) {}
