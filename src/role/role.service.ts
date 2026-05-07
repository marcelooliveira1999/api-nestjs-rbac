import {
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PagedDto } from '../common/pagination/dto/paged.dto';
import { PaginationDto } from '../common/pagination/dto/pagination.dto';
import { Pagination } from '../common/pagination/pagination';
import { Permission } from '../permission/entities/permission.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './entities/role.entity';

@Injectable()
@ApiBearerAuth()
export class RoleService {
  constructor(
    @InjectRepository(Role) private readonly repository: Repository<Role>
  ) {}

  async create(createRoleDto: CreateRoleDto): Promise<Role> {
    const existing = await this.repository.findOne({
      where: { name: createRoleDto.name }
    });

    if (existing) {
      throw new ConflictException();
    }

    const role = this.repository.create({
      name: createRoleDto.name,
      permissions: createRoleDto.permissions.map(
        (p): Partial<Permission> => ({
          id: p
        })
      )
    });

    await this.repository.save(role);
    return await this.findOne(role.id);
  }

  async findAll(paginationDto: PaginationDto): Promise<PagedDto<Role>> {
    return await Pagination(this.repository, paginationDto, {
      orderedProperty: 'createdAt'
    });
  }

  async findOne(id: string): Promise<Role> {
    const role = await this.repository.findOne({
      relations: ['permissions'],
      where: { id }
    });

    if (!role) {
      throw new NotFoundException();
    }

    return role;
  }

  async update(id: string, updateRoleDto: UpdateRoleDto): Promise<Role> {
    const role = await this.findOne(id);
    const update = this.repository.merge(role, updateRoleDto);
    return await this.repository.save(update);
  }

  async remove(id: string): Promise<void> {
    const role = await this.findOne(id);
    await this.repository.softRemove(role);
  }

  async updatePermissions(id: string, permissions: string[]): Promise<void> {
    const role = await this.repository.findOne({
      relations: ['permissions'],
      where: { id }
    });

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    const currentIds = role.permissions.map((r) => r.id);

    const toAdd = permissions.filter((id) => !currentIds.includes(id));
    const toRemove = currentIds.filter((id) => !permissions.includes(id));

    const relation = this.repository
      .createQueryBuilder()
      .relation(Role, 'permissions')
      .of(id);

    if (toAdd.length) {
      await relation.add(toAdd);
    }

    if (toRemove.length) {
      await relation.remove(toRemove);
    }
  }
}
