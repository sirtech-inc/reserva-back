import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/common/common.module";
import { UserDto } from "../dto/user.dto";
import * as bcrypt from 'bcrypt';

@Injectable()
export class RegisterUpdateUsersUseCase {
  constructor(
    private readonly _prisma: PrismaService,
  ) {}

  async handle(id: string, payload: UserDto) {
    try {
      if (!id) {
        // Crear usuario

        const exist = await this._prisma.user.findFirst({
          where: {
            email: payload.email,
          },
        });

        if (exist) {
          return {
            success: false,
            message: 'Ya se encuentra registrado con este correo.',
          };
        }

        await this._prisma.user.create({
          data: {
            name: payload.name,
            email: payload.email,
            password: await bcrypt.hash(payload.password, 10),
          }
        })

        return {
          success: true,
          message: 'Usuario registrado correctamente',
        };
 
      } else {
        const exist = await this._prisma.user.findUnique({ where: { id } });
        if (!exist) {
          return {
            success: false,
            message: 'El usuario no existe',
          };
        }

        await this._prisma.user.update({
          data: {
            name: payload.name,
            email: payload.email,
          },
          where: {
            id: id,
          }
        })

        return {
          success: true,
          message: 'Usuario actualizado correctamente',
        };

      }
    } catch (error) {
      console.log(error);
      return {
        success: false,
        message: 'Error al intentar guardar la informacion',
      };
    }
  }
}