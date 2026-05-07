import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation
} from '@nestjs/swagger';
import { PagedDto } from '../common/pagination/dto/paged.dto';
import { PaginationDto } from '../common/pagination/dto/pagination.dto';
import { Permissions } from '../permission/common/permissions.decorator';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserRolesDto } from './dto/update-user-roles.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { UserSwagger } from './swagger/user.swagger';
import { UserService } from './user.service';

@Controller('user')
@ApiBearerAuth()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @Permissions('user.create')
  @ApiOperation({ summary: 'Create new user' })
  @ApiOkResponse({ type: UserSwagger })
  async create(@Body() createUserDto: CreateUserDto): Promise<User> {
    return await this.userService.create(createUserDto);
  }

  @Get()
  @Permissions('user.read')
  @ApiOperation({ summary: 'List all users' })
  @ApiOkResponse({ type: PagedDto<UserSwagger> })
  async findAll(
    @Query() paginationDto: PaginationDto
  ): Promise<PagedDto<User>> {
    return await this.userService.findAll(paginationDto);
  }

  @Get(':id')
  @Permissions('user.read')
  @ApiOperation({ summary: 'Find one user by id' })
  @ApiOkResponse({ type: UserSwagger })
  async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<User> {
    return await this.userService.findOne(id);
  }

  @Patch(':id')
  @Permissions('user.update')
  @ApiOperation({ summary: 'Update one user by id' })
  @ApiOkResponse({ type: UserSwagger })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUserDto: UpdateUserDto
  ): Promise<User> {
    return await this.userService.update(id, updateUserDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Permissions('user.delete')
  @ApiOperation({ summary: 'Delete one user by id' })
  @ApiNoContentResponse()
  async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return await this.userService.remove(id);
  }

  @Patch(':id/roles')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Permissions('user.update')
  @ApiOperation({ summary: 'Update roles of user by id' })
  @ApiNoContentResponse()
  async updateRoles(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUserRolesDto: UpdateUserRolesDto
  ): Promise<void> {
    return await this.userService.updateRoles(id, updateUserRolesDto.roles);
  }
}
