import {
  FindOptionsOrder,
  FindOptionsWhere,
  ObjectLiteral,
  Repository
} from 'typeorm';
import { PagedDto } from './dto/paged.dto';
import { PaginationDto } from './dto/pagination.dto';

type PaginationOptions<Entity> = {
  filter?: FindOptionsWhere<Entity>;
  orderedProperty: keyof Entity;
};

export async function Pagination<Entity extends ObjectLiteral>(
  repository: Repository<Entity>,
  paginationDto: PaginationDto,
  options: PaginationOptions<Entity>
): Promise<PagedDto<Entity>> {
  const { page, limit, order } = paginationDto;
  const skip = (page - 1) * limit;

  const [data, total] = await repository.findAndCount({
    where: options.filter,
    take: limit,
    skip,
    order: {
      [options.orderedProperty]: order
    } as FindOptionsOrder<Entity>
  });

  return {
    data: data,
    totalItems: total,
    currentPage: page,
    itemsPerPage: limit,
    totalPages: Math.ceil(total / limit),
    hasNextPage: page * limit < total,
    hasPreviousPage: page > 1
  };
}
