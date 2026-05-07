import {
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { PagedDto } from '../common/pagination/dto/paged.dto';
import { PaginationDto } from '../common/pagination/dto/pagination.dto';
import { Pagination } from '../common/pagination/pagination';
import { Permission } from '../permission/entities/permission.entity';
import { CreateScreenDto } from './dto/create-screen.dto';
import { UpdateScreenDto } from './dto/update-screen.dto';
import { Screen } from './entities/screen.entity';

@Injectable()
export class ScreenService {
  constructor(
    @InjectRepository(Screen) private readonly repository: Repository<Screen>
  ) {}

  async create(createScreenDto: CreateScreenDto): Promise<Screen> {
    const existing = await this.repository.findOne({
      where: { name: createScreenDto.name }
    });

    if (existing) {
      throw new ConflictException();
    }

    let parent: Screen | undefined = undefined;

    if (createScreenDto.parentId) {
      parent = await this.findOne(createScreenDto.parentId);
    }

    const screen = this.repository.create({
      ...createScreenDto,
      permissions: createScreenDto.permissions?.map(
        (p): Partial<Permission> => ({
          id: p
        })
      ),
      parent
    });

    await this.repository.save(screen);
    return await this.findOne(screen.id);
  }

  async findAll(paginationDto: PaginationDto): Promise<PagedDto<Screen>> {
    return await Pagination(this.repository, paginationDto, {
      orderedProperty: 'createdAt'
    });
  }

  async findOne(id: string): Promise<Screen> {
    const screen = await this.repository.findOne({
      relations: ['permissions', 'children', 'children.permissions'],
      where: { id }
    });

    if (!screen) {
      throw new NotFoundException();
    }

    return screen;
  }

  async update(id: string, updateScreenDto: UpdateScreenDto): Promise<Screen> {
    const screen = await this.findOne(id);
    const update = this.repository.merge(screen, updateScreenDto);
    return await this.repository.save(update);
  }

  async remove(id: string): Promise<void> {
    const screen = await this.findOne(id);
    await this.repository.softRemove(screen);
  }

  async updatePermissions(id: string, permissions: string[]): Promise<void> {
    const role = await this.repository.findOne({
      relations: ['permissions'],
      where: { id }
    });

    if (!role) {
      throw new NotFoundException('Screen not found');
    }

    const currentIds = role.permissions.map((r) => r.id);

    const toAdd = permissions.filter((id) => !currentIds.includes(id));
    const toRemove = currentIds.filter((id) => !permissions.includes(id));

    const relation = this.repository
      .createQueryBuilder()
      .relation(Screen, 'permissions')
      .of(id);

    if (toAdd.length) {
      await relation.add(toAdd);
    }

    if (toRemove.length) {
      await relation.remove(toRemove);
    }
  }

  async getAllScreens() {
    return await this.repository.find({
      relations: ['permissions', 'children', 'children.permissions'],
      where: {
        parent: IsNull()
      },
      order: {
        order: 'ASC'
      }
    });
  }
}
