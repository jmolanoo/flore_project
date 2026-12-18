import { Router } from "express";
import {
  cancelMyReservation,
  createReservation,
  deleteReservation,
  getMyReservations,
  getReservations,
  updateReservationStatus,
} from "../controllers/reservation.controller.js";
import { USER_ROLES } from "../constants/roles.js";
import {
  authRequired,
  optionalAuth,
  requireRole,
} from "../middlewares/auth.middleware.js";
import { publicWriteRateLimiter } from "../middlewares/rateLimit.middleware.js";
import { validateBody, validateObjectId } from "../middlewares/validate.middleware.js";
import {
  createReservationSchema,
  updateReservationStatusSchema,
} from "../schemas/reservation.schema.js";

const router = Router();

// Public storefront reservation (optional auth attaches user when logged in)
router.post(
  "/",
  publicWriteRateLimiter,
  optionalAuth,
  validateBody(createReservationSchema),
  createReservation
);

// Authenticated customer endpoints
router.get("/mine", authRequired, getMyReservations);
router.patch("/:id/cancel", authRequired, validateObjectId(), cancelMyReservation);

// Employee-only reservation management endpoints
router.use(authRequired, requireRole(USER_ROLES.EMPLOYEE));
router.get("/", getReservations);
router.patch(
  "/:id",
  validateObjectId(),
  validateBody(updateReservationStatusSchema),
  updateReservationStatus
);
router.delete("/:id", validateObjectId(), deleteReservation);

export default router;
