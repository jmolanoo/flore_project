import { Router } from "express";
import {
  deleteUser,
  getUsers,
  getUsersByRole,
  updateUser,
} from "../controllers/user.controller.js";
import { USER_ROLES } from "../constants/roles.js";
import { authRequired, requireRole } from "../middlewares/auth.middleware.js";
import { validateBody, validateObjectId } from "../middlewares/validate.middleware.js";
import { updateUserSchema } from "../schemas/user.schema.js";

const router = Router();

router.use(authRequired, requireRole(USER_ROLES.EMPLOYEE));

router.get("/", getUsers);
router.get("/role/:role", getUsersByRole);
router.put("/:id", validateObjectId(), validateBody(updateUserSchema), updateUser);
router.delete("/:id", validateObjectId(), deleteUser);

export default router;
