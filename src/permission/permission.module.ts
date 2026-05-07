import { Module } from '@nestjs/common';
import { DiscoveryModule } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Permission } from './entities/permission.entity';
import { PermissionDiscoveryService } from './permission-discovery.service';
import { PermissionSyncService } from './permission-sync.service';
import { PermissionController } from './permission.controller';
import { PermissionService } from './permission.service';

@Module({
  imports: [TypeOrmModule.forFeature([Permission]), DiscoveryModule],
  controllers: [PermissionController],
  providers: [
    PermissionService,
    PermissionDiscoveryService,
    PermissionSyncService
  ]
})
export class PermissionModule {}
