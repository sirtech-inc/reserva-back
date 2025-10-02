import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { CommonModule } from 'src/common/common.module';
import { RegisterUpdateUsersUseCase } from './use-cases/register-update-user.use-case';

@Module({
  imports: [CommonModule],
  controllers: [UsersController],
  providers: [UsersService, RegisterUpdateUsersUseCase],
})
export class UsersModule {}
