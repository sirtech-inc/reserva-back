import { Injectable } from '@nestjs/common'; 
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/common/common.module';

@Injectable()
export class UsersService {
  constructor(private readonly _prisma: PrismaService) {}

  async findAll() {
    return await this._prisma.user.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(where: Prisma.UserWhereInput) {
    return await this._prisma.user.findFirst({
      where,
    });
  }

  async findAllActives() {
    return await this._prisma.user.findMany({
        where: {
            status: true,
        },
        orderBy: {
            createdAt: 'desc',
        },
    });
  }

  async update(where: Prisma.UserWhereUniqueInput, data: Prisma.UserUpdateInput) {
    return await this._prisma.user.update({ where, data });
  }
}
