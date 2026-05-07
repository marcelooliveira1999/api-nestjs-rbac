import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MinLength
} from 'class-validator';

export class CreateScreenDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @ApiProperty()
  name: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @ApiProperty()
  label: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  route: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional()
  icon?: string;

  @IsInt()
  @IsOptional()
  @ApiProperty()
  order: number;

  @IsUUID()
  @IsOptional()
  @ApiPropertyOptional()
  parentId?: string;

  @IsUUID(undefined, { each: true })
  @IsArray()
  @IsOptional()
  @ApiPropertyOptional({ type: [String] })
  permissions?: string[];
}
