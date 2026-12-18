import { Router } from "express";
import {
  getWhatsAppTemplate,
  updateWhatsAppTemplate,
} from "../controllers/setting.controller.js";
import { USER_ROLES } from "../constants/roles.js";
import { authRequired, requireRole } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/validate.middleware.js";
import { updateWhatsAppTemplateSchema } from "../schemas/setting.schema.js";

const router = Router();

router.use(authRequired, requireRole(USER_ROLES.EMPLOYEE));
router.get("/whatsapp-template", getWhatsAppTemplate);
router.put(
  "/whatsapp-template",
  validateBody(updateWhatsAppTemplateSchema),
  updateWhatsAppTemplate
);

export default router;
