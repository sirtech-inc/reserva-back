import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class SalaDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    name: string;
}
