import { z } from "zod";
import { RESERVATION_STATUSES } from "../constants/reservationStatus.js";
import { optionalWhatsappSchema } from "./common.schema.js";

export const createReservationSchema = z.object({
  cliente: z
    .string({ required_error: "El nombre del cliente es obligatorio" })
    .trim()
    .min(3, "Ingresa tu nombre completo (mínimo 3 caracteres)")
    .max(80, "El nombre no puede superar 80 caracteres"),
  phone: optionalWhatsappSchema,
  email: z
    .string()
    .trim()
    .email("Correo electrónico inválido")
    .optional()
    .or(z.literal("")),
  guestCount: z.coerce
    .number()
    .int("La cantidad de personas debe ser entera")
    .min(1, "Mínimo 1 persona")
    .max(20, "Máximo 20 personas")
    .optional()
    .default(2),
  mesa: z.string().trim().min(1, "La mesa es obligatoria"),
  fecha: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Fecha inválida",
  }),
  horaInicio: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Formato de hora inválido (HH:MM)"),
});

export const updateReservationStatusSchema = z.object({
  estado: z.enum(RESERVATION_STATUSES, {
    errorMap: () => ({ message: "Estado de reserva inválido" }),
  }),
});
