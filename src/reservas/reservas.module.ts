import { Module } from '@nestjs/common';
import { ReservasService } from './reservas.service';
import { ReservasController } from './reservas.controller';
import { CommonModule } from 'src/common/common.module';
import { RegisterUpdateReservasUseCase } from './use-cases/register-update-reserva.use-case';
import { ValidateSalaAvailabilityUseCase } from './use-cases/validate-sala-availability.use-case';

@Module({
  imports: [CommonModule],
  controllers: [ReservasController],
  providers: [
    ReservasService,
    RegisterUpdateReservasUseCase,
    ValidateSalaAvailabilityUseCase
  ],
})
export class ReservasModule {}
