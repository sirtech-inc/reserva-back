import { Module } from '@nestjs/common';
import { SalasService } from './salas.service';
import { SalasController } from './salas.controller';
import { CommonModule } from 'src/common/common.module';
import { RegisterUpdateSalasUseCase } from './use-cases/register-update-salas.use-case';

@Module({
  imports: [CommonModule],
  controllers: [SalasController],
  providers: [SalasService, RegisterUpdateSalasUseCase],
})
export class SalasModule {}
