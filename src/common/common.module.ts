import { Module } from "@nestjs/common";
import { PrismaService } from "./services/prisma.service";
import { StatusDto } from "./dtos/status.dto";

export { PrismaService, StatusDto };

@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class CommonModule {}
