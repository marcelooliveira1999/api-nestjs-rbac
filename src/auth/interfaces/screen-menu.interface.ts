import { ApiProperty } from '@nestjs/swagger';

export class ScreenMenu {
  @ApiProperty()
  label: string;

  @ApiProperty()
  route: string;

  @ApiProperty({ required: false })
  icon?: string;

  @ApiProperty({
    type: () => [ScreenMenu],
    nullable: true
  })
  children: (ScreenMenu | null)[];
}
