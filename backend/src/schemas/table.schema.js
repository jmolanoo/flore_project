import { z } from "zod";

export const createTableSchema = z.object({
  number: z.number({
    required_error: "El número de mesa es requerido"
  }),
  capacity: z.number({
    required_error: "La capacidad es requerida"
  }).int().positive(),
  zone: z.enum(['vip', 'terraza', 'principal']),
});

