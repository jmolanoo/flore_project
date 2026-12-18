import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import { AppError } from "../errors/AppError.js";
import { USER_ROLES } from "../constants/roles.js";
import { createAccessToken } from "../utils/jwt.js";

const serializeUser = (user) => ({
  id: user._id,
  username: user.username,
  email: user.email,
  phone: user.phone || "",
  address: user.address || "",
  role: user.role,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

export const registerUser = async ({
  username,
  email,
  password,
  phone = "",
  address = "",
}) => {
  const normalizedEmail = email.toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw new AppError("El correo electrónico ya está registrado", 400);
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    username,
    email: normalizedEmail,
    password: passwordHash,
    phone,
    address,
    role: USER_ROLES.CLIENT,
  });

  const token = await createAccessToken({ id: newUser._id, role: newUser.role });
  return { user: serializeUser(newUser), token };
};

export const loginUser = async ({ email, password }) => {
  const normalizedEmail = email.toLowerCase();
  const userFound = await User.findOne({ email: normalizedEmail });
  if (!userFound) {
    throw new AppError("Credenciales inválidas", 400);
  }

  const isMatch = await bcrypt.compare(password, userFound.password);
  if (!isMatch) {
    throw new AppError("Credenciales inválidas", 400);
  }

  const token = await createAccessToken({ id: userFound._id, role: userFound.role });
  return { user: serializeUser(userFound), token };
};

export const getUserById = async (userId) => {
  const userFound = await User.findById(userId);
  if (!userFound) {
    throw new AppError("Usuario no encontrado", 404);
  }
  return serializeUser(userFound);
};

export const updateUserProfile = async (userId, { username, phone, address }) => {
  const updates = {};
  if (username !== undefined) updates.username = username;
  if (phone !== undefined) updates.phone = phone;
  if (address !== undefined) updates.address = address;

  const updated = await User.findByIdAndUpdate(userId, updates, {
    new: true,
    runValidators: true,
  });

  if (!updated) {
    throw new AppError("Usuario no encontrado", 404);
  }

  return serializeUser(updated);
};
