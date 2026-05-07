import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsUUID } from 'class-validator';

export class UpdateScreenPermissionsDto {
  @IsUUID(undefined, { each: true })
  @IsArray()
  @ApiProperty({ type: [String] })
  permissions: string[];
}
