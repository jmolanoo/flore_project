import { z } from "zod";
import { ORDER_STATUSES } from "../constants/orderStatus.js";
import { addressSchema, whatsappSchema } from "./common.schema.js";

export const createOrderSchema = z.object({
  customer: z.object({
    name: z
      .string({ required_error: "El nombre es obligatorio" })
      .trim()
      .min(3, "Ingresa tu nombre completo (mínimo 3 caracteres)")
      .max(80, "El nombre no puede superar 80 caracteres"),
    address: addressSchema,
    phone: whatsappSchema,
    description: z.string().trim().max(300, "Las notas no pueden superar 300 caracteres").optional(),
  }),
  items: z
    .array(
      z.object({
        dishId: z.string().trim().min(1, "El identificador del plato es obligatorio"),
        title: z.string().trim().optional(),
        price: z.number().nonnegative().optional(),
        quantity: z.number().int().min(1, "La cantidad mínima es 1"),
      })
    )
    .min(1, "Debe incluir al menos un plato"),
  total: z.number().positive().optional(),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES, {
    errorMap: () => ({
      message: `Estado inválido — usa: ${ORDER_STATUSES.join(", ")}`,
    }),
  }),
});
