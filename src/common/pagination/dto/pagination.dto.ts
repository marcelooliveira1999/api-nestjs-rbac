import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, Max, Min } from 'class-validator';

export enum OrderBy {
  ASC = 'asc',
  DESC = 'desc'
}

export class PaginationDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(5)
  @Max(100)
  @ApiPropertyOptional({ default: 5 })
  limit: number = 5;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @ApiPropertyOptional({ default: 1 })
  page: number = 1;

  @IsOptional()
  @IsEnum(OrderBy)
  @ApiPropertyOptional({ enum: OrderBy, default: OrderBy.ASC })
  order: OrderBy = OrderBy.ASC;
}
