import { Router } from "express";
import { getUsers, getUsersByRole, updateUser, deleteUser } from "../controllers/user.controller.js";

const router = Router();

router.get("/", getUsers);
router.get("/role/:role", getUsersByRole);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
