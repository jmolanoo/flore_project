import { z } from "zod";

export const createDishSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "El identificador es demasiado corto")
    .regex(/^[a-z0-9_-]+$/i, "El slug solo puede contener letras, números, guiones y guiones bajos")
    .optional(),
  title_es: z.string({ required_error: "El título en español es obligatorio" }).trim().min(2),
  title_en: z.string({ required_error: "El título en inglés es obligatorio" }).trim().min(2),
  description_es: z.string({ required_error: "La descripción en español es obligatoria" }).trim().min(4),
  description_en: z.string({ required_error: "La descripción en inglés es obligatoria" }).trim().min(4),
  label_es: z.string().trim().optional().default(""),
  label_en: z.string().trim().optional().default(""),
  category: z.string({ required_error: "La categoría es obligatoria" }).trim().min(2),
  price: z.coerce.number({ required_error: "El precio es obligatorio" }).positive("El precio debe ser mayor a 0"),
  image: z.string({ required_error: "La imagen es obligatoria" }).trim().url("La imagen debe ser una URL válida"),
  available: z.boolean().optional().default(true),
  featured: z.boolean().optional().default(false),
  tags: z.array(z.string().trim()).optional().default([]),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export const updateDishSchema = createDishSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes proporcionar al menos un campo para actualizar",
  });

export const updateDishAvailabilitySchema = z.object({
  available: z.boolean({ required_error: "El estado de disponibilidad es requerido" }),
});
