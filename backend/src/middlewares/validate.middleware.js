import mongoose from "mongoose";
import { AppError } from "../errors/AppError.js";

/**
 * Validates req.body against a Zod schema and replaces it with parsed data.
 */
export const validateBody = (schema) => (req, _res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Validates req.query against a Zod schema and stores parsed output on req.validatedQuery.
 */
export const validateQuery = (schema) => (req, _res, next) => {
  try {
    req.validatedQuery = schema.parse(req.query);
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Ensures a route parameter is a valid MongoDB ObjectId.
 */
export const validateObjectId = (paramName = "id") => (req, _res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params[paramName])) {
    return next(new AppError("ID inválido", 400));
  }
  return next();
};
