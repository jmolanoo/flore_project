import { Router } from "express";
import {
  createOrder,
  getMyOrders,
  getOrders,
  getOrdersByStatus,
  getOrderStatistics,
  updateOrderStatus,
} from "../controllers/order.controller.js";
import { USER_ROLES } from "../constants/roles.js";
import {
  authRequired,
  optionalAuth,
  requireRole,
} from "../middlewares/auth.middleware.js";
import { publicWriteRateLimiter } from "../middlewares/rateLimit.middleware.js";
import { validateBody, validateObjectId } from "../middlewares/validate.middleware.js";
import { createOrderSchema, updateOrderStatusSchema } from "../schemas/order.schema.js";

const router = Router();

// Storefront checkout (supports both guest and authenticated users)
router.post(
  "/",
  publicWriteRateLimiter,
  optionalAuth,
  validateBody(createOrderSchema),
  createOrder
);

// Authenticated customer order history
router.get("/mine", authRequired, getMyOrders);

// Employee-only order management endpoints
router.use(authRequired, requireRole(USER_ROLES.EMPLOYEE));
router.get("/", getOrders);
router.get("/stats", getOrderStatistics);
router.get("/status/:status", getOrdersByStatus);
router.patch(
  "/:id/status",
  validateObjectId(),
  validateBody(updateOrderStatusSchema),
  updateOrderStatus
);

export default router;
