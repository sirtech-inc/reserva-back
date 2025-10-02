import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/common/common.module";
import { SalaDto } from "../dto/sala.dto";

@Injectable()
export class RegisterUpdateSalasUseCase {
  constructor(
    private readonly _prisma: PrismaService,
  ) {}

  async handle(id: string, payload: SalaDto) {
    try {
      if (!id) {
        // Crear sala

        const exist = await this._prisma.sala.findFirst({
          where: {
            name: payload.name,
          },
        });

        if (exist) {
          return {
            success: false,
            message: 'Ya se encuentra registrado con este correo.',
          };
        }

        await this._prisma.sala.create({
          data: {
            name: payload.name,
          }
        })

        return {
          success: true,
          message: 'Sala registrada correctamente',
        };
 
      } else {
        const exist = await this._prisma.sala.findUnique({ where: { id } });
        if (!exist) {
          return {
            success: false,
            message: 'La sala no existe',
          };
        }

        await this._prisma.sala.update({
          data: {
            name: payload.name,
          },
          where: {
            id: id,
          }
        })

        return {
          success: true,
          message: 'Sala actualizada correctamente',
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