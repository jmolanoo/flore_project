import { z } from "zod";

export const orderSchema = z.object({
  customer: z.object({
    name: z.string().min(2, "Nombre muy corto"),
    address: z.string().min(4, "Dirección inválida"),
    phone: z.string().min(7, "Teléfono inválido"),
    description: z.string().optional()
  }),
  items: z.array(
    z.object({
      dishId: z.string(),
      title: z.string(),
      price: z.number().positive(),
      quantity: z.number().min(1)
    })
  ).min(1, "Debe incluir al menos un plato"),

  total: z.number().positive()
});
