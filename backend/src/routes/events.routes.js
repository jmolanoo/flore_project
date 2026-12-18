import { Router } from "express";
import { USER_ROLES } from "../constants/roles.js";
import { authRequired, requireRole } from "../middlewares/auth.middleware.js";
import { subscribeAdminEvents } from "../utils/eventBus.js";

const router = Router();

router.get("/", authRequired, requireRole(USER_ROLES.EMPLOYEE), (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders?.();

  res.write(`event: connected\ndata: ${JSON.stringify({ status: "connected" })}\n\n`);

  const unsubscribe = subscribeAdminEvents((event) => {
    res.write(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`);
  });

  const heartbeat = setInterval(() => {
    res.write(": heartbeat\n\n");
  }, 25000);

  req.on("close", () => {
    clearInterval(heartbeat);
    unsubscribe();
  });
});

export default router;
