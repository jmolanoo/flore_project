import { env } from "../config/env.js";

export const AUTH_COOKIE_NAME = "token";

const BASE_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax",
  secure: env.cookieSecure,
  path: "/",
};

export const setAuthCookie = (res, token) => {
  res.cookie(AUTH_COOKIE_NAME, token, {
    ...BASE_COOKIE_OPTIONS,
    maxAge: 24 * 60 * 60 * 1000,
  });
};

export const clearAuthCookie = (res) => {
  res.clearCookie(AUTH_COOKIE_NAME, BASE_COOKIE_OPTIONS);
};
