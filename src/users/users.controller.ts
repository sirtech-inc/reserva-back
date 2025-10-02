import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { RegisterUpdateUsersUseCase } from './use-cases/register-update-user.use-case';
import { UserDto } from './dto/user.dto';
import { StatusDto } from 'src/common/common.module';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly registerUpdateUsersUseCase: RegisterUpdateUsersUseCase,
  ) {}

  @Post()
  create(@Body() payload: UserDto) {
    return this.registerUpdateUsersUseCase.handle('', payload);
  }

  @Patch(':id')
  update(@Body() payload: UserDto, @Param('id') id: string) {
    return this.registerUpdateUsersUseCase.handle(id, payload);
  }

  @Get('actives')
  async findAllActives() {
    return await this.usersService.findAllActives();
  }

  @Get()
  async findAll() {
    return await this.usersService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.usersService.findOne({
      id,
    });
  }

  @Patch('inactivoOrActivo/:id')
  async activeOrinactive(@Param('id') id: string, @Body() statusDto: StatusDto) {
    try {
      await this.usersService.update(
        { id },
        {
          status: statusDto.status,
        },
      );

      return {
        success: true,
        message: statusDto.status ? 'Usuario activado con éxito' : 'Usuario inactivado con éxito',
      };
    } catch (error) {
      console.log(error);
      return {
        success: false,
        message: 'Error al actualizar el usuario',
      };
    }
  }
}
