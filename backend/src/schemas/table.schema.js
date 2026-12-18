import { z } from "zod";
import { TABLE_ZONES } from "../constants/tableZones.js";

export const createTableSchema = z.object({
  number: z
    .number({ required_error: "El número de mesa es requerido" })
    .int()
    .positive("El número de mesa debe ser positivo"),
  capacity: z
    .number({ required_error: "La capacidad es requerida" })
    .int()
    .positive("La capacidad debe ser positiva"),
  zone: z.enum(TABLE_ZONES, {
    errorMap: () => ({ message: "Zona inválida" }),
  }),
});

export const updateTableSchema = createTableSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes proporcionar al menos un campo para actualizar",
  });

export const availableTablesQuerySchema = z.object({
  zona: z
    .enum(TABLE_ZONES, { errorMap: () => ({ message: "Zona inválida" }) })
    .optional(),
  fecha: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Fecha inválida",
  }),
  horaInicio: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Formato de horaInicio inválido (HH:MM)"),
  horaFin: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Formato de horaFin inválido (HH:MM)")
    .optional(),
  guestCount: z.coerce.number().int().min(1).max(20).optional(),
});
