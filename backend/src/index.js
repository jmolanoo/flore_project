import "dotenv/config";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase, disconnectDatabase } from "./config/database.js";
import { seedDatabase } from "./config/seed.js";
import { logger } from "./utils/logger.js";

const bootstrap = async () => {
  try {
    await connectDatabase();

    if (env.seedDefaultData) {
      await seedDatabase();
    }

    const server = app.listen(env.port, () => {
      logger.info({ port: env.port }, `Server running on http://localhost:${env.port}`);
    });

    const shutdown = async (signal) => {
      logger.info({ signal }, "Closing HTTP server and database connection");
      server.close(async () => {
        await disconnectDatabase();
        process.exit(0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    logger.fatal({ err: error }, "Fatal startup error");
    process.exit(1);
  }
};

bootstrap();
