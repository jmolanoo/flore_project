import User from "../models/user.model.js";
import { AppError } from "../errors/AppError.js";
import { USER_ROLES, USER_ROLE_VALUES } from "../constants/roles.js";
import { buildPaginatedResponse, parsePagination } from "../utils/pagination.js";

export const listUsers = async (query = {}) => {
  const filter = {};

  if (query.role && query.role !== "all") {
    if (!USER_ROLE_VALUES.includes(query.role)) {
      throw new AppError("Rol inválido", 400);
    }
    filter.role = query.role;
  }

  if (query.search && query.search.trim()) {
    const regex = new RegExp(query.search.trim(), "i");
    filter.$or = [{ username: regex }, { email: regex }, { phone: regex }];
  }

  const { page, limit, skip, isPaginated } = parsePagination(query);
  if (!isPaginated) {
    return User.find(filter).select("-password").sort({ createdAt: -1 });
  }

  const [items, total] = await Promise.all([
    User.find(filter).select("-password").sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);

  return buildPaginatedResponse(items, total, page, limit);
};

export const listUsersByRole = async (role) => {
  if (!USER_ROLE_VALUES.includes(role)) {
    throw new AppError("Rol inválido", 400);
  }
  return User.find({ role }).select("-password").sort({ createdAt: -1 });
};

export const updateUserById = async (id, data, actingUserId = null) => {
  const targetUser = await User.findById(id);
  if (!targetUser) {
    throw new AppError("Usuario no encontrado", 404);
  }

  const isDemotingEmployee =
    targetUser.role === USER_ROLES.EMPLOYEE &&
    data.role &&
    data.role !== USER_ROLES.EMPLOYEE;

  if (isDemotingEmployee) {
    if (actingUserId && String(id) === String(actingUserId)) {
      throw new AppError("No puedes cambiar tu propio rol de administrador", 400);
    }
    const employeeCount = await User.countDocuments({ role: USER_ROLES.EMPLOYEE });
    if (employeeCount <= 1) {
      throw new AppError("Debe existir al menos un administrador en el sistema", 400);
    }
  }

  const updatedUser = await User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).select("-password");

  return updatedUser;
};

export const deleteUserById = async (id, actingUserId = null) => {
  if (actingUserId && String(id) === String(actingUserId)) {
    throw new AppError("No puedes eliminar tu propia cuenta", 400);
  }

  const targetUser = await User.findById(id);
  if (!targetUser) {
    throw new AppError("Usuario no encontrado", 404);
  }

  if (targetUser.role === USER_ROLES.EMPLOYEE) {
    const employeeCount = await User.countDocuments({ role: USER_ROLES.EMPLOYEE });
    if (employeeCount <= 1) {
      throw new AppError("Debe existir al menos un administrador en el sistema", 400);
    }
  }

  await User.findByIdAndDelete(id);
};
