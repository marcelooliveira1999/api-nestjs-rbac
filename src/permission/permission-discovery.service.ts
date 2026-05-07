import { Injectable } from '@nestjs/common';
import { DiscoveryService, Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from './common/permissions.decorator';

@Injectable()
export class PermissionDiscoveryService {
  constructor(
    private readonly discovery: DiscoveryService,
    private readonly reflector: Reflector
  ) {}

  getAllPermissions(): string[] {
    const controllers = this.discovery.getControllers();
    const permissions = new Set<string>();

    controllers.forEach(({ instance }) => {
      if (!instance) return;

      const prototype = Object.getPrototypeOf(instance);
      Object.getOwnPropertyNames(prototype).forEach((method) => {
        const handler = prototype[method];

        const perms = this.reflector.get<string[]>(PERMISSIONS_KEY, handler); // eslint-disable-line @typescript-eslint/no-unsafe-argument
        if (perms) perms.forEach((p) => permissions.add(p));
      });
    });

    return Array.from(permissions);
  }
}
