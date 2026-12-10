import { Router } from "express";
import {
  createTable,
  getTables,
  updateTable,
  deleteTable,
  getAvailableTables
} from "../controllers/table.controller.js";

import { validateSchema } from "../middlewares/validate.middleware.js";
import { createTableSchema } from "../schemas/table.schema.js";

const router = Router();

router.get("/", getTables);
router.post("/", validateSchema(createTableSchema), createTable);
router.put("/:id", updateTable);
router.delete("/:id", deleteTable);
router.get("/available", getAvailableTables);

export default router;
