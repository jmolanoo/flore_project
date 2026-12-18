import crypto from "node:crypto";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import pinoHttp from "pino-http";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env.js";
import apiRouter from "./routes/index.js";
import { openApiSpec } from "./docs/openapi.js";
import { logger } from "./utils/logger.js";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware.js";

const app = express();

app.set("trust proxy", 1);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
  })
);
app.use(
  cors({
    origin: env.corsOrigins,
    credentials: true,
  })
);

if (!env.isTest) {
  app.use(
    pinoHttp({
      logger,
      genReqId: (req, res) => {
        const existingId = req.headers["x-request-id"];
        const requestId = typeof existingId === "string" && existingId ? existingId : crypto.randomUUID();
        res.setHeader("x-request-id", requestId);
        return requestId;
      },
      autoLogging: {
        ignore: (req) => req.url === "/api/health",
      },
    })
  );
}

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.get("/api/docs.json", (_req, res) => res.json(openApiSpec));
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));
app.use("/api", apiRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
