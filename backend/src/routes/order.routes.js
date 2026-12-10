import { Router } from "express";
import {
  createOrder,
  getOrders,
  updateOrderStatus,
  getOrdersByStatus,
  getOrderStatistics
} from "../controllers/order.controller.js";

const router = Router();

router.post("/", createOrder);
router.get("/", getOrders);
router.get("/status/:status", getOrdersByStatus); 
router.patch("/:id/status", updateOrderStatus);
router.get("/stats", getOrderStatistics);

export default router;
