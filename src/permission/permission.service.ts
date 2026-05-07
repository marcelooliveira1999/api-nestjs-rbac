import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PagedDto } from '../common/pagination/dto/paged.dto';
import { PaginationDto } from '../common/pagination/dto/pagination.dto';
import { Pagination } from '../common/pagination/pagination';
import { Permission } from './entities/permission.entity';

@Injectable()
export class PermissionService {
  constructor(
    @InjectRepository(Permission)
    private readonly repository: Repository<Permission>
  ) {}

  async findAll(paginationDto: PaginationDto): Promise<PagedDto<Permission>> {
    return Pagination(this.repository, paginationDto, {
      orderedProperty: 'createdAt'
    });
  }
}
