import { Router } from "express";
import { validateSchema } from "../middlewares/validate.middleware.js";
import { 
  createReservationSchema,
  updateReservationStatusSchema
} from "../schemas/reservation.schema.js";

import {
  createReservation,
  getReservations,
  updateReservationStatus,
  deleteReservation
} from "../controllers/reservation.controller.js";

const router = Router();

router.get("/", getReservations);

router.post(
  "/", 
  validateSchema(createReservationSchema),
  createReservation
);

router.patch(
  "/:id",
  validateSchema(updateReservationStatusSchema),
  updateReservationStatus
);

router.delete("/:id", deleteReservation);

export default router;

