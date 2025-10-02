import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { SalasModule } from './salas/salas.module';
import { ReservasModule } from './reservas/reservas.module';

@Module({
  imports: [UsersModule, SalasModule, ReservasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
