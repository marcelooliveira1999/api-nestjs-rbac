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
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation
} from '@nestjs/swagger';
import { PagedDto } from '../common/pagination/dto/paged.dto';
import { PaginationDto } from '../common/pagination/dto/pagination.dto';
import { Permissions } from '../permission/common/permissions.decorator';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRolePermissionsDto } from './dto/update-role-permissions.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './entities/role.entity';
import { RoleService } from './role.service';
import { RoleSwagger } from './swagger/role.swagger';

@Controller('role')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post()
  @Permissions('role.create')
  @ApiOperation({ summary: 'Create new role' })
  @ApiOkResponse({ type: RoleSwagger })
  async create(@Body() createRoleDto: CreateRoleDto): Promise<Role> {
    return this.roleService.create(createRoleDto);
  }

  @Get()
  @Permissions('role.read')
  @ApiOperation({ summary: 'List all roles' })
  @ApiOkResponse({ type: PagedDto<RoleSwagger> })
  async findAll(
    @Query() paginationDto: PaginationDto
  ): Promise<PagedDto<Role>> {
    return await this.roleService.findAll(paginationDto);
  }

  @Get(':id')
  @Permissions('role.read')
  @ApiOperation({ summary: 'Find one role by id' })
  @ApiOkResponse({ type: RoleSwagger })
  async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<Role> {
    return await this.roleService.findOne(id);
  }

  @Patch(':id')
  @Permissions('role.update')
  @ApiOperation({ summary: 'Update one role by id' })
  @ApiOkResponse({ type: RoleSwagger })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUserDto: UpdateRoleDto
  ): Promise<Role> {
    return await this.roleService.update(id, updateUserDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Permissions('role.delete')
  @ApiOperation({ summary: 'Delete one role by id' })
  @ApiNoContentResponse()
  async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return await this.roleService.remove(id);
  }

  @Patch(':id/permissions')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Permissions('role.update')
  @ApiOperation({ summary: 'Update permissions of role by id' })
  @ApiNoContentResponse()
  async updateRoles(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateRolePermissionsDto: UpdateRolePermissionsDto
  ): Promise<void> {
    return await this.roleService.updatePermissions(
      id,
      updateRolePermissionsDto.permissions
    );
  }
}
