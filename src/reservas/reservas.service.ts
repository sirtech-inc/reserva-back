import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/common/common.module';

@Injectable()
export class ReservasService {
  constructor(private readonly _prisma: PrismaService) {}

  async findAll() {
    return await this._prisma.reserva.findMany({
      include: {
        sala: true,
        user: true
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return await this._prisma.reserva.findFirst({
      where: {
        id,
      },
      include: {
        sala: true,
        user: true
      }
    });
  }

  async findAllActives() {
    return await this._prisma.reserva.findMany({
      where: {
        status: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async update(where: Prisma.ReservaWhereUniqueInput, data: Prisma.ReservaUpdateInput) {
    return await this._prisma.reserva.update({ where, data });
  }
}
