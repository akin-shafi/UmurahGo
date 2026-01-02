// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtService } from './jwt.service';
import { JwtStrategy } from './jwt.strategy';
import { BasicAuthGuard } from './basic-auth.guard';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RolesGuard } from './roles.guard';
import { UserModule } from '../user/user.module'; // <-- import UserModule

@Module({
  imports: [
    ConfigModule,
    UserModule, // <-- now AuthService can get UserRepository
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('USER_JWT_SECRET') || 'default_jwt_secret',
        signOptions: { expiresIn: '1h' },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtService,
    JwtStrategy,
    BasicAuthGuard,
    JwtAuthGuard,
    RolesGuard,
  ],
  exports: [
    AuthService,
    JwtService,
    JwtStrategy,
    JwtAuthGuard,
    RolesGuard,
    BasicAuthGuard,
  ],
})
export class AuthModule {}
