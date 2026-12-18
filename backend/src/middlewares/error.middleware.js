import { ZodError } from "zod";
import { env } from "../config/env.js";
import { AppError } from "../errors/AppError.js";
import { logger } from "../utils/logger.js";

export const notFoundHandler = (req, _res, next) => {
  next(new AppError(`Ruta no encontrada: ${req.originalUrl}`, 404));
};

export const errorHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    const errors = err.errors.map((issue) => issue.message);
    return res.status(400).json({
      message: errors[0] || "Datos inválidos",
      errors,
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
      ...(err.errors ? { errors: err.errors } : {}),
    });
  }

  if (err?.code === 11000) {
    return res.status(409).json({ message: "El registro ya existe" });
  }

  if (err?.name === "CastError") {
    return res.status(400).json({ message: "ID inválido" });
  }

  if (err?.name === "ValidationError") {
    const errors = Object.values(err.errors).map((item) => item.message);
    return res.status(400).json({
      message: "Error de validación",
      errors,
    });
  }

  logger.error({ err }, "Unhandled error");
  return res.status(500).json({
    message: env.isProduction ? "Error interno del servidor" : err.message,
  });
};
