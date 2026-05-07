import { ApiProperty } from '@nestjs/swagger';
import { ScreenMenu } from '../interfaces/screen-menu.interface';

export class SignInSwagger {
  @ApiProperty()
  accessToken: string;

  @ApiProperty()
  expiresIn: number;

  @ApiProperty({
    type: () => ScreenMenu
  })
  screenMenu: (ScreenMenu | null)[];
}
