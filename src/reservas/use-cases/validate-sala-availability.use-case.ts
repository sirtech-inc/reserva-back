import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/common/common.module";

@Injectable()
export class ValidateSalaAvailabilityUseCase {
  constructor(
    private readonly _prisma: PrismaService,
  ) {}

  async handle(salaId: string, dateString: string, startTimeString: string, endTimeString: string) {
    try {
      // Crear objetos Date combinando la fecha con las horas
      const baseDate = new Date(dateString);
      
      // Crear las fechas completas combinando fecha + hora
      const startDateTime = new Date(`${dateString}T${startTimeString}:00.000Z`);
      const endDateTime = new Date(`${dateString}T${endTimeString}:00.000Z`);
      
      // Validar que las fechas sean válidas
      if (isNaN(baseDate.getTime()) || isNaN(startDateTime.getTime()) || isNaN(endDateTime.getTime())) {
        return {
          available: false,
          message: 'Formato de fecha u hora inválido.'
        };
      }

      // Buscar reservas existentes para la misma sala en la misma fecha
      // que se superpongan con el rango de horas solicitado
      const existingReservation = await this._prisma.reserva.findFirst({
        where: {
          salaId: salaId,
          date: baseDate,
          status: true,
          OR: [
            // Caso 1: La hora de inicio solicitada está dentro de una reserva existente
            {
              AND: [
                { startTime: { lte: startDateTime } },
                { endTime: { gt: startDateTime } }
              ]
            },
            // Caso 2: La hora de fin solicitada está dentro de una reserva existente
            {
              AND: [
                { startTime: { lt: endDateTime } },
                { endTime: { gte: endDateTime } }
              ]
            },
            // Caso 3: La reserva solicitada contiene completamente una reserva existente
            {
              AND: [
                { startTime: { gte: startDateTime } },
                { endTime: { lte: endDateTime } }
              ]
            }
          ]
        }
      });

      if (existingReservation) {
        return {
          available: false,
          message: 'La sala no está disponible en el horario solicitado.'
        };
      }

      return {
        available: true,
        message: 'La sala está disponible en el horario solicitado.'
      };
    } catch (error) {
      console.log(error);
      return {
        available: false,
        message: 'Error al verificar la disponibilidad de la sala.'
      };
    }
  }
}