import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/common/common.module";
import { ReservaDto } from "../dto/reserva.dto";
import { ValidateSalaAvailabilityUseCase } from "./validate-sala-availability.use-case";

@Injectable()
export class RegisterUpdateReservasUseCase {
  constructor(
    private readonly _prisma: PrismaService,
    private readonly validateSalaAvailabilityUseCase: ValidateSalaAvailabilityUseCase,
  ) {}

  async handle(id: string, payload: ReservaDto) {
    try {
      if (!id) {
        // Crear reserva
        
        // Convertir strings a objetos Date válidos
        const dateObj = new Date(payload.date);
        const startTimeObj = new Date(`${payload.date}T${payload.startTime}:00.000Z`);
        const endTimeObj = new Date(`${payload.date}T${payload.endTime}:00.000Z`);
        
        // Validar que las fechas sean válidas
        if (isNaN(dateObj.getTime()) || isNaN(startTimeObj.getTime()) || isNaN(endTimeObj.getTime())) {
          return {
            success: false,
            message: 'Formato de fecha u hora inválido.',
          };
        }
        
        // Validar disponibilidad de la sala
        const availabilityResult = await this.validateSalaAvailabilityUseCase.handle(
          payload.salaId,
          payload.date,
          payload.startTime,
          payload.endTime
        );
        
        if (!availabilityResult.available) {
          return {
            success: false,
            message: availabilityResult.message,
          };
        }

        await this._prisma.reserva.create({
          data: {
            name: payload.name,
            userId: payload.userId,
            salaId: payload.salaId,
            date: dateObj,
            startTime: startTimeObj,
            endTime: endTimeObj,
          }
        })

        return {
          success: true,
          message: 'Reserva registrada correctamente',
        };
 
      } else {
        const exist = await this._prisma.reserva.findUnique({ where: { id } });
        if (!exist) {
          return {
            success: false,
            message: 'La reserva no existe',
          };
        }
        
        // Convertir strings a objetos Date
         const dateObj = new Date(payload.date);
         const startTimeObj = new Date(`${payload.date}T${payload.startTime}:00.000Z`);
         const endTimeObj = new Date(`${payload.date}T${payload.endTime}:00.000Z`);
         
         // Validar que las fechas sean válidas
         if (isNaN(dateObj.getTime()) || isNaN(startTimeObj.getTime()) || isNaN(endTimeObj.getTime())) {
           return {
             success: false,
             message: 'Formato de fecha u hora inválido.',
           };
         }
         
         // Si cambia la sala o la fecha/hora, validar disponibilidad
         if (exist.salaId !== payload.salaId || 
             exist.date.toISOString() !== dateObj.toISOString() ||
             exist.startTime.toISOString() !== startTimeObj.toISOString() ||
             exist.endTime.toISOString() !== endTimeObj.toISOString()) {
           
           const availabilityResult = await this.validateSalaAvailabilityUseCase.handle(
             payload.salaId,
             payload.date,
             payload.startTime,
             payload.endTime
           );
           
           if (!availabilityResult.available) {
             return {
               success: false,
               message: availabilityResult.message,
             };
           }
         }

        await this._prisma.reserva.update({
          data: {
            name: payload.name,
            userId: payload.userId,
            salaId: payload.salaId,
            date: dateObj,
            startTime: startTimeObj,
            endTime: endTimeObj,
          },
          where: {
            id: id,
          }
        })

        return {
          success: true,
          message: 'Reserva actualizada correctamente',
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