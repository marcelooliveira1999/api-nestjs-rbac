import {
  forwardRef,
  Inject,
  Injectable,
  UnauthorizedException
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { ScreenService } from '../screen/screen.service';
import { UserService } from '../user/user.service';
import { SignInDto } from './dto/sign-in.dto';
import { AuthUser } from './interfaces/auth-user.interface';
import { SignInSwagger } from './swagger/sing-in.swagger';
import { buildMenu } from './utils/build-menu.util';

@Injectable()
export class AuthService {
  private readonly saltRounds = 12;

  constructor(
    @Inject(forwardRef(() => UserService))
    private readonly userService: UserService,
    private readonly screenService: ScreenService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ) {}

  async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, this.saltRounds);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
  }

  async signIn(signInDto: SignInDto): Promise<SignInSwagger> {
    const user = await this.userService.findByEmail(signInDto.email);

    if (!user) {
      throw new UnauthorizedException();
    }

    const samePassword = await this.comparePassword(
      signInDto.password,
      user.password
    );

    if (!samePassword) {
      throw new UnauthorizedException();
    }

    const payload: AuthUser = {
      sub: user.id,
      name: user.name,
      email: user.email,
      permissions: await this.userService.getUserPermissions(user.id)
    };

    const token = await this.jwtService.signAsync(payload);
    const screens = await this.screenService.getAllScreens();

    return {
      accessToken: token,
      expiresIn: +this.configService.get<number>('JWT_TTL')!,
      screenMenu: buildMenu(screens, payload.permissions)
    };
  }
}
