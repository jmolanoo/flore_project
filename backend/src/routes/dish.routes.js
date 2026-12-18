import { Router } from "express";
import {
  createDish,
  deleteDish,
  getDishes,
  updateDish,
  updateDishAvailability,
} from "../controllers/dish.controller.js";
import { USER_ROLES } from "../constants/roles.js";
import { authRequired, requireRole } from "../middlewares/auth.middleware.js";
import { validateBody, validateObjectId } from "../middlewares/validate.middleware.js";
import {
  createDishSchema,
  updateDishAvailabilitySchema,
  updateDishSchema,
} from "../schemas/dish.schema.js";

const router = Router();

router.get("/", getDishes);

router.use(authRequired, requireRole(USER_ROLES.EMPLOYEE));
router.post("/", validateBody(createDishSchema), createDish);
router.put("/:id", validateObjectId(), validateBody(updateDishSchema), updateDish);
router.patch(
  "/:id/availability",
  validateObjectId(),
  validateBody(updateDishAvailabilitySchema),
  updateDishAvailability
);
router.delete("/:id", validateObjectId(), deleteDish);

export default router;
