import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsUUID } from 'class-validator';

export class UpdateUserRolesDto {
  @IsUUID(undefined, { each: true })
  @IsArray()
  @ApiProperty({ type: [String] })
  roles: string[];
}
