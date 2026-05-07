import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthGuard } from './auth/auth.guard';
import { AuthModule } from './auth/auth.module';
import { dataSourceOptions } from './db/data-source';
import { PermissionModule } from './permission/permission.module';
import { PermissionsGuard } from './permission/permissions.guard';
import { RoleModule } from './role/role.module';
import { ScreenModule } from './screen/screen.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRoot({
      ...dataSourceOptions,
      autoLoadEntities: true
    }),
    JwtModule.registerAsync({
      useFactory: (configService: ConfigService): JwtModuleOptions => {
        return {
          secret: configService.get<string>('JWT_SECRET')!,
          signOptions: { expiresIn: +configService.get('JWT_TTL') }
        };
      },
      inject: [ConfigService],
      global: true
    }),
    AuthModule,
    UserModule,
    RoleModule,
    PermissionModule,
    ScreenModule
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard
    },
    {
      provide: APP_GUARD,
      useClass: PermissionsGuard
    }
  ]
})
export class AppModule {}
