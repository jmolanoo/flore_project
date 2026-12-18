import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

/**
 * Signs a JWT access token valid for 1 day.
 */
export const createAccessToken = (payload) =>
  new Promise((resolve, reject) => {
    jwt.sign(payload, env.tokenSecret, { expiresIn: "1d" }, (err, token) => {
      if (err) return reject(err);
      resolve(token);
    });
  });

/**
 * Verifies and decodes a JWT access token.
 */
export const verifyAccessToken = (token) =>
  new Promise((resolve, reject) => {
    jwt.verify(token, env.tokenSecret, (err, decoded) => {
      if (err) return reject(err);
      resolve(decoded);
    });
  });
