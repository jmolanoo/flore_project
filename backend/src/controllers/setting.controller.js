import * as settingService from "../services/setting.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getWhatsAppTemplate = asyncHandler(async (_req, res) => {
  const data = await settingService.getWhatsAppTemplate();
  res.json(data);
});

export const updateWhatsAppTemplate = asyncHandler(async (req, res) => {
  const data = await settingService.updateWhatsAppTemplate(req.body.template);
  res.json(data);
});
