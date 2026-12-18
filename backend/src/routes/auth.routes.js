import { Router } from "express";
import {
  login,
  logout,
  profile,
  register,
  updateProfile,
  verifyToken,
} from "../controllers/auth.controller.js";
import { authRequired } from "../middlewares/auth.middleware.js";
import { authRateLimiter } from "../middlewares/rateLimit.middleware.js";
import { validateBody } from "../middlewares/validate.middleware.js";
import {
  loginSchema,
  registerSchema,
  updateProfileSchema,
} from "../schemas/auth.schema.js";

const router = Router();

router.post("/register", authRateLimiter, validateBody(registerSchema), register);
router.post("/login", authRateLimiter, validateBody(loginSchema), login);
router.post("/logout", logout);
router.get("/profile", authRequired, profile);
router.put("/profile", authRequired, validateBody(updateProfileSchema), updateProfile);
router.get("/verify", authRequired, verifyToken);

export default router;
