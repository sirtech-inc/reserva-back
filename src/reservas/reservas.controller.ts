import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ReservasService } from './reservas.service';
import { RegisterUpdateReservasUseCase } from './use-cases/register-update-reserva.use-case';
import { ReservaDto } from './dto/reserva.dto';
import { StatusDto } from 'src/common/common.module';

@Controller('reservas')
export class ReservasController {
  constructor(
    private readonly reservasService: ReservasService,
    private readonly registerUpdateReservasUseCase: RegisterUpdateReservasUseCase
  ) {}

  @Get()
  async findAll() {
    return await this.reservasService.findAll();
  }

  @Get('actives')
  async findAllActives() {
    return await this.reservasService.findAllActives();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.reservasService.findOne(id);
  }
  
  @Post()
  async create(@Body() reservaDto: ReservaDto) {
    return await this.registerUpdateReservasUseCase.handle('', reservaDto);
  }
  
  @Patch(':id')
  async update(@Param('id') id: string, @Body() reservaDto: ReservaDto) {
    return await this.registerUpdateReservasUseCase.handle(id, reservaDto);
  }

  @Patch('inactivoOrActivo/:id')
  async activeOrinactive(@Param('id') id: string, @Body() statusDto: StatusDto) {
    try {
      await this.reservasService.update(
        { id },
        {
          status: statusDto.status,
        },
      );

      return {
        success: true,
        message: statusDto.status ? 'Reserva activada con éxito' : 'Reserva inactivada con éxito',
      };
    } catch (error) {
      console.log(error);
      return {
        success: false,
        message: 'Error al actualizar la reserva',
      };
    }
  }
}
