import apiClient from "./client";

export const getWhatsAppTemplateRequest = () => apiClient.get("/settings/whatsapp-template");
export const updateWhatsAppTemplateRequest = (template) =>
  apiClient.put("/settings/whatsapp-template", { template });
