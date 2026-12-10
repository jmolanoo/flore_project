import { z } from "zod";

export const createReservationSchema = z.object({
  cliente: z.string().min(1, "El nombre del cliente es obligatorio"),
  mesa: z.string().min(1),
  fecha: z.string().datetime(),
  horaInicio: z.string().min(1)
});

export const updateReservationStatusSchema = z.object({
  estado: z.enum(["pendiente", "confirmada", "cancelada"])
});
