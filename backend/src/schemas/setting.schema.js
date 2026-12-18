import { z } from "zod";

export const updateWhatsAppTemplateSchema = z.object({
  template: z
    .string({ required_error: "El mensaje es obligatorio" })
    .trim()
    .min(10, "El mensaje debe tener al menos 10 caracteres")
    .max(1500, "El mensaje no puede superar 1500 caracteres"),
});
