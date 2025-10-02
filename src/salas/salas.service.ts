import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/common/common.module';

@Injectable()
export class SalasService {
  
  constructor(private readonly _prisma: PrismaService) {}

  async findAll() {
    return await this._prisma.sala.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return await this._prisma.sala.findFirst({
      where: {
        id,
      },
    });
  }

  async findAllActives() {
    return await this._prisma.sala.findMany({
        where: {
            status: true,
        },
        orderBy: {
            createdAt: 'desc',
        },
    });
  }

  async update(where: Prisma.SalaWhereUniqueInput, data: Prisma.SalaUpdateInput) {
    return await this._prisma.sala.update({ where, data });
  }

}
