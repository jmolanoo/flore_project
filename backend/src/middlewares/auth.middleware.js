import { AppError } from "../errors/AppError.js";
import { AUTH_COOKIE_NAME } from "../utils/cookie.js";
import { verifyAccessToken } from "../utils/jwt.js";

/**
 * Verifies the JWT cookie and attaches req.user.
 */
export const authRequired = async (req, _res, next) => {
  const token = req.cookies?.[AUTH_COOKIE_NAME];
  if (!token) {
    return next(new AppError("No hay token, autorización denegada", 401));
  }

  try {
    const decoded = await verifyAccessToken(token);
    req.user = { id: decoded.id, role: decoded.role };
    return next();
  } catch {
    return next(new AppError("Token inválido o expirado", 401));
  }
};

/**
 * Attaches req.user if a valid JWT cookie is present; otherwise continues anonymously.
 */
export const optionalAuth = async (req, _res, next) => {
  const token = req.cookies?.[AUTH_COOKIE_NAME];
  if (!token) {
    return next();
  }

  try {
    const decoded = await verifyAccessToken(token);
    req.user = { id: decoded.id, role: decoded.role };
  } catch {
    req.user = undefined;
  }
  return next();
};

/**
 * Restricts route access to users matching one of the allowed roles.
 */
export const requireRole = (...allowedRoles) => (req, _res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return next(new AppError("No tienes permisos para realizar esta acción", 403));
  }
  return next();
};
