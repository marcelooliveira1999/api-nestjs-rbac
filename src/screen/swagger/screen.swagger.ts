import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ScreenSwagger {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  label: string;

  @ApiProperty()
  route: string;

  @ApiPropertyOptional()
  icon?: string;

  @ApiProperty()
  order: number;

  @ApiPropertyOptional({ type: ScreenSwagger })
  parent?: ScreenSwagger;

  @ApiProperty({ type: [ScreenSwagger] })
  children: Screen[];

  @ApiProperty({ type: [String] })
  permissions: string[];

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
