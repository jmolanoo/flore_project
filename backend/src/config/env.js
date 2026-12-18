const nodeEnv = process.env.NODE_ENV || "development";
const tokenSecret = process.env.TOKEN_SECRET || "dev_secret_change_me";

if (
  nodeEnv === "production" &&
  (!tokenSecret || tokenSecret === "dev_secret_change_me" || tokenSecret.length < 16)
) {
  throw new Error("TOKEN_SECRET must be set to a strong secret (>=16 chars) in production");
}

export const env = Object.freeze({
  nodeEnv,
  isProduction: nodeEnv === "production",
  isTest: nodeEnv === "test",
  port: Number(process.env.PORT) || 3000,
  mongodbUri: process.env.MONGODB_URI || "mongodb://localhost:27017/flore",
  tokenSecret,
  corsOrigins: (process.env.FRONTEND_URL || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  cookieSecure: process.env.COOKIE_SECURE === "true",
  seedDefaultData: process.env.SEED_DEFAULT_DATA === "true",
  seedAdminEmail: process.env.SEED_ADMIN_EMAIL || "admin@flore.com",
  seedAdminPassword: process.env.SEED_ADMIN_PASSWORD || "admin123",
  businessOpenHour: Number(process.env.BUSINESS_OPEN_HOUR) || 7,
  businessCloseHour: Number(process.env.BUSINESS_CLOSE_HOUR) || 22,
});
