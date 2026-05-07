import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { PermissionSyncService } from '../src/permission/permission-sync.service';

async function run() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const syncService = app.get(PermissionSyncService);
  await syncService.sync();

  const logger = new Logger();
  logger.log('Permissions synced...', PermissionSyncService.name);

  await app.close();
}

void run();
