import {
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthService } from '../auth/auth.service';
import { PagedDto } from '../common/pagination/dto/paged.dto';
import { PaginationDto } from '../common/pagination/dto/pagination.dto';
import { Pagination } from '../common/pagination/pagination';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly repository: Repository<User>,
    private readonly authService: AuthService
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const existing = await this.repository.findOneBy({
      email: createUserDto.email
    });

    if (existing) {
      throw new ConflictException();
    }

    const password = await this.authService.hashPassword(
      createUserDto.password
    );

    const user = this.repository.create({
      ...createUserDto,
      password
    });

    return await this.repository.save(user);
  }

  async findAll(paginationDto: PaginationDto): Promise<PagedDto<User>> {
    return Pagination(this.repository, paginationDto, {
      orderedProperty: 'createdAt'
    });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.repository.findOne({
      where: { id }
    });

    if (!user) {
      throw new NotFoundException();
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.repository.findOne({
      relations: { roles: { permissions: true } },
      where: { email }
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    const update = this.repository.merge(user, updateUserDto);
    return await this.repository.save(update);
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await this.repository.softRemove(user);
  }

  async getUserPermissions(id: string): Promise<string[]> {
    const user = await this.repository.findOne({
      relations: ['roles', 'roles.permissions'],
      where: { id }
    });

    if (!user) {
      throw new NotFoundException();
    }

    const permissions: Set<string> = new Set<string>();

    user.roles.forEach((r) => {
      return r.permissions.forEach((p) => permissions.add(p.code));
    });

    return Array.from(permissions);
  }

  async updateRoles(id: string, roles: string[]): Promise<void> {
    const user = await this.repository.findOne({
      relations: ['roles'],
      where: { id }
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const currentIds = user.roles.map((r) => r.id);

    const toAdd = roles.filter((id) => !currentIds.includes(id));
    const toRemove = currentIds.filter((id) => !roles.includes(id));

    const relation = this.repository
      .createQueryBuilder()
      .relation(User, 'roles')
      .of(id);

    if (toAdd.length) {
      await relation.add(toAdd);
    }

    if (toRemove.length) {
      await relation.remove(toRemove);
    }
  }
}
