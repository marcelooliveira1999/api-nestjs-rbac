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
import { CreateScreenDto } from './dto/create-screen.dto';
import { UpdateScreenPermissionsDto } from './dto/update-screen-permissions.dto';
import { UpdateScreenDto } from './dto/update-screen.dto';
import { Screen } from './entities/screen.entity';
import { ScreenService } from './screen.service';
import { ScreenSwagger } from './swagger/screen.swagger';

@Controller('screen')
export class ScreenController {
  constructor(private readonly screenService: ScreenService) {}

  @Post()
  @Permissions('screen.create')
  @ApiOperation({ summary: 'Create new screen' })
  @ApiOkResponse({ type: ScreenSwagger })
  async create(@Body() createRoleDto: CreateScreenDto): Promise<Screen> {
    return this.screenService.create(createRoleDto);
  }

  @Get()
  @Permissions('screen.read')
  @ApiOperation({ summary: 'List all screens' })
  @ApiOkResponse({ type: PagedDto<ScreenSwagger> })
  async findAll(
    @Query() paginationDto: PaginationDto
  ): Promise<PagedDto<Screen>> {
    return await this.screenService.findAll(paginationDto);
  }

  @Get(':id')
  @Permissions('screen.read')
  @ApiOperation({ summary: 'Find one screen by id' })
  @ApiOkResponse({ type: ScreenSwagger })
  async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<Screen> {
    return await this.screenService.findOne(id);
  }

  @Patch(':id')
  @Permissions('screen.update')
  @ApiOperation({ summary: 'Update one screen by id' })
  @ApiOkResponse({ type: ScreenSwagger })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUserDto: UpdateScreenDto
  ): Promise<Screen> {
    return await this.screenService.update(id, updateUserDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Permissions('screen.delete')
  @ApiOperation({ summary: 'Delete one screen by id' })
  @ApiNoContentResponse()
  async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return await this.screenService.remove(id);
  }

  @Patch(':id/permissions')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Permissions('screen.update')
  @ApiOperation({ summary: 'Update permissions of screen by id' })
  @ApiNoContentResponse()
  async updateRoles(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateScreenPermissionsDto: UpdateScreenPermissionsDto
  ): Promise<void> {
    return await this.screenService.updatePermissions(
      id,
      updateScreenPermissionsDto.permissions
    );
  }
}
