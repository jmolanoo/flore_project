import { z } from "zod";
import { USER_ROLE_VALUES } from "../constants/roles.js";
import { optionalAddressSchema, optionalWhatsappSchema } from "./common.schema.js";

export const updateUserSchema = z
  .object({
    username: z.string().trim().min(2, "El nombre debe tener al menos 2 caracteres").max(80).optional(),
    email: z.string().trim().email("Correo electrónico inválido").optional(),
    phone: optionalWhatsappSchema,
    address: optionalAddressSchema,
    role: z.enum(USER_ROLE_VALUES).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes proporcionar al menos un campo para actualizar",
  });
