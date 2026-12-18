import { Router } from "express";
import mongoose from "mongoose";
import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import orderRoutes from "./order.routes.js";
import tableRoutes from "./table.routes.js";
import reservationRoutes from "./reservation.routes.js";
import dishRoutes from "./dish.routes.js";
import eventsRoutes from "./events.routes.js";
import settingRoutes from "./setting.routes.js";

const router = Router();

router.get("/health", (_req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  res.status(isConnected ? 200 : 503).json({
    status: isConnected ? "ok" : "degraded",
    database: isConnected ? "connected" : "disconnected",
    uptime: process.uptime(),
  });
});

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/orders", orderRoutes);
router.use("/tables", tableRoutes);
router.use("/reservations", reservationRoutes);
router.use("/dishes", dishRoutes);
router.use("/events", eventsRoutes);
router.use("/settings", settingRoutes);

export default router;
