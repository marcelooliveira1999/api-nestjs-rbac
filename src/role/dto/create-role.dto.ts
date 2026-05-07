import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsNotEmpty,
  IsString,
  IsUUID,
  MinLength
} from 'class-validator';

export class CreateRoleDto {
  @IsString()
  @MinLength(3)
  @IsNotEmpty()
  @ApiProperty()
  name: string;

  @IsUUID(undefined, { each: true })
  @IsArray()
  @ArrayMinSize(1)
  @ApiProperty({ type: [String] })
  permissions: string[];
}
