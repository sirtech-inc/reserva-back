import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SalasService } from './salas.service';
import { RegisterUpdateSalasUseCase } from './use-cases/register-update-salas.use-case';
import { SalaDto } from './dto/sala.dto';
import { StatusDto } from 'src/common/common.module';

@Controller('salas')
export class SalasController {
  constructor(
    private readonly salasService: SalasService,
    private readonly registerUpdateSalasUseCase: RegisterUpdateSalasUseCase,
  ) {}

  @Get()
  async findAll() {
    return await this.salasService.findAll();
  }

  @Post()
  create(@Body() payload: SalaDto) {
    return this.registerUpdateSalasUseCase.handle('', payload);
  }

  @Patch(':id')
  update(@Body() payload: SalaDto, @Param('id') id: string) {
    return this.registerUpdateSalasUseCase.handle(id, payload);
  }

  @Get('actives')
  async findAllActives() {
    return await this.salasService.findAllActives();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.salasService.findOne(id);
  }

  @Patch('inactivoOrActivo/:id')
  async activeOrinactive(@Param('id') id: string, @Body() statusDto: StatusDto) {
    try {
      await this.salasService.update(
        { id },
        {
          status: statusDto.status,
        },
      );

      return {
        success: true,
        message: statusDto.status ? 'Sala activada con éxito' : 'Sala inactivada con éxito',
      };
    } catch (error) {
      console.log(error);
      return {
        success: false,
        message: 'Error al actualizar la sala',
      };
    }
  }
}
