import { Router } from "express";
import { login, profile, logout, register } from "../controllers/auth.controller.js";
import { loginSchema, registerSchema } from "../schemas/auth.schema.js";
import { validateSchema as validate } from "../middlewares/validate.middleware.js";

const router = Router();

router.post("/login", validate(loginSchema), login);
router.post("/logout", logout);
router.post("/register", validate(registerSchema), register);

export default router;