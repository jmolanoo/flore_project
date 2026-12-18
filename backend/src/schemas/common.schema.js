import { z } from "zod";

export const cleanPhoneDigits = (value = "") => String(value).replace(/[^\d]/g, "");

export const whatsappSchema = z
  .string({ required_error: "El número de WhatsApp es obligatorio" })
  .trim()
  .refine((value) => /^\d{10,15}$/.test(cleanPhoneDigits(value)), {
    message: "Ingresa un número de WhatsApp válido (10 a 15 dígitos)",
  });

export const optionalWhatsappSchema = z
  .string()
  .trim()
  .optional()
  .refine((value) => !value || /^\d{10,15}$/.test(cleanPhoneDigits(value)), {
    message: "Ingresa un número de WhatsApp válido (10 a 15 dígitos)",
  });

export const addressSchema = z
  .string({ required_error: "La dirección es obligatoria" })
  .trim()
  .min(6, "Ingresa una dirección completa (mínimo 6 caracteres)")
  .max(160, "La dirección no puede superar 160 caracteres");

export const optionalAddressSchema = z
  .string()
  .trim()
  .max(160, "La dirección no puede superar 160 caracteres")
  .optional()
  .refine((value) => !value || value.length >= 6, {
    message: "La dirección debe tener al menos 6 caracteres",
  });

export const strongPasswordSchema = z
  .string({ required_error: "La contraseña es obligatoria" })
  .min(6, "La contraseña debe tener al menos 6 caracteres")
  .regex(/^(?=.*[A-Za-z])(?=.*\d).{6,}$/, {
    message: "La contraseña debe tener al menos 6 caracteres, una letra y un número",
  });
