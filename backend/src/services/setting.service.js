import Setting from "../models/setting.model.js";
import {
  DEFAULT_WHATSAPP_ORDER_TEMPLATE,
  WHATSAPP_TEMPLATE_KEY,
  WHATSAPP_TEMPLATE_VARIABLES,
} from "../constants/whatsappTemplate.js";

export const getWhatsAppTemplate = async () => {
  const existing = await Setting.findOne({ key: WHATSAPP_TEMPLATE_KEY });
  return {
    template:
      typeof existing?.value === "string" && existing.value.trim()
        ? existing.value
        : DEFAULT_WHATSAPP_ORDER_TEMPLATE,
    defaultTemplate: DEFAULT_WHATSAPP_ORDER_TEMPLATE,
    variables: WHATSAPP_TEMPLATE_VARIABLES,
  };
};

export const updateWhatsAppTemplate = async (template) => {
  const updated = await Setting.findOneAndUpdate(
    { key: WHATSAPP_TEMPLATE_KEY },
    { value: template },
    { new: true, upsert: true, runValidators: true }
  );

  return {
    template: updated.value,
    defaultTemplate: DEFAULT_WHATSAPP_ORDER_TEMPLATE,
    variables: WHATSAPP_TEMPLATE_VARIABLES,
  };
};
