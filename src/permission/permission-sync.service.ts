import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Permission } from './entities/permission.entity';
import { PermissionDiscoveryService } from './permission-discovery.service';

@Injectable()
export class PermissionSyncService {
  private logger = new Logger();

  constructor(
    @InjectRepository(Permission)
    private readonly repository: Repository<Permission>,
    private readonly discovery: PermissionDiscoveryService
  ) {}

  async sync() {
    const discovered = this.discovery.getAllPermissions();

    const existing = await this.repository.find();
    const existingCodes = new Set(existing.map((p) => p.code));

    const toInsert = discovered
      .filter((code) => !existingCodes.has(code))
      .map((code) => this.repository.create({ code }));

    this.logger.log(
      `${toInsert.length} new permissions found...`,
      PermissionDiscoveryService.name
    );

    if (toInsert.length) {
      await this.repository.save(toInsert);
    }
  }
}
