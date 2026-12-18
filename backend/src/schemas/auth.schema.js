import { z } from "zod";
import {
  optionalAddressSchema,
  optionalWhatsappSchema,
  strongPasswordSchema,
} from "./common.schema.js";

export const loginSchema = z.object({
  email: z.string({ required_error: "El correo es obligatorio" }).trim().email("Correo electrónico inválido"),
  password: z
    .string({ required_error: "La contraseña es obligatoria" })
    .min(6, "La contraseña debe tener al menos 6 caracteres"),
});

export const registerSchema = z.object({
  username: z
    .string({ required_error: "El nombre de usuario es obligatorio" })
    .trim()
    .min(3, "El usuario debe tener al menos 3 caracteres")
    .max(80, "El nombre no puede superar 80 caracteres"),
  email: z.string({ required_error: "El correo es obligatorio" }).trim().email("Correo electrónico inválido"),
  password: strongPasswordSchema,
  phone: optionalWhatsappSchema,
  address: optionalAddressSchema,
});

export const updateProfileSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, "El nombre debe tener al menos 3 caracteres")
      .max(80, "El nombre no puede superar 80 caracteres")
      .optional(),
    phone: optionalWhatsappSchema,
    address: optionalAddressSchema,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes proporcionar al menos un campo para actualizar",
  });
