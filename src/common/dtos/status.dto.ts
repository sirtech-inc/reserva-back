import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';

export class StatusDto {
  @ApiProperty({
    description: 'Estado de la tabla',
    required: true,
  })
  @IsBoolean()
  status: boolean;
}
