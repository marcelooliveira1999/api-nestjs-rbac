import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { IsPublic } from './common/is-public.decorator';
import { SignInDto } from './dto/sign-in.dto';
import { SignInSwagger } from './swagger/sing-in.swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  @IsPublic()
  @ApiOperation({ summary: 'Login' })
  @ApiOkResponse({ type: SignInSwagger })
  async signIn(@Body() signInDto: SignInDto): Promise<SignInSwagger> {
    return await this.authService.signIn(signInDto);
  }
}
