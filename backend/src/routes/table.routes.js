import { Router } from "express";
import {
  createTable,
  deleteTable,
  getAvailableTables,
  getTables,
  updateTable,
} from "../controllers/table.controller.js";
import { USER_ROLES } from "../constants/roles.js";
import { authRequired, requireRole } from "../middlewares/auth.middleware.js";
import {
  validateBody,
  validateObjectId,
  validateQuery,
} from "../middlewares/validate.middleware.js";
import {
  availableTablesQuerySchema,
  createTableSchema,
  updateTableSchema,
} from "../schemas/table.schema.js";

const router = Router();

// Public storefront endpoints
router.get("/", getTables);
router.get("/available", validateQuery(availableTablesQuerySchema), getAvailableTables);

// Employee-only table management endpoints
router.use(authRequired, requireRole(USER_ROLES.EMPLOYEE));
router.post("/", validateBody(createTableSchema), createTable);
router.put("/:id", validateObjectId(), validateBody(updateTableSchema), updateTable);
router.delete("/:id", validateObjectId(), deleteTable);

export default router;
