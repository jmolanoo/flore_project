import pino from "pino";
import { env } from "../config/env.js";

export const logger = pino({
  level: env.isTest ? "silent" : env.isProduction ? "info" : "debug",
  base: { service: "flore-api" },
});
