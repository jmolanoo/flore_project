import * as userService from "../services/user.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getUsers = asyncHandler(async (req, res) => {
  const result = await userService.listUsers(req.query);
  res.json(result);
});

export const getUsersByRole = asyncHandler(async (req, res) => {
  const users = await userService.listUsersByRole(req.params.role);
  res.json(users);
});

export const updateUser = asyncHandler(async (req, res) => {
  const updatedUser = await userService.updateUserById(
    req.params.id,
    req.body,
    req.user?.id
  );
  res.json(updatedUser);
});

export const deleteUser = asyncHandler(async (req, res) => {
  await userService.deleteUserById(req.params.id, req.user?.id);
  res.json({ message: "Usuario eliminado correctamente" });
});
