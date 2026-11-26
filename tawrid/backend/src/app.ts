import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import { corsOrigins, env } from "./config/env.js";
import { openApiDocument } from "./config/openapi.js";
import { checkDatabaseConnection } from "./config/prisma.js";
import { ApiError } from "./errors/api-error.js";
import { errorHandler } from "./middlewares/error-handler.js";
import { notFoundHandler } from "./middlewares/not-found.js";

type DatabaseCheck = () => Promise<void>;

export function createApp(databaseCheck: DatabaseCheck = checkDatabaseConnection) {
  const app = express();

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }

        callback(new ApiError(403, "ORIGIN_NOT_ALLOWED", "Origine non autorisée."));
      },
    }),
  );
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 300,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/v1/health", (_request, response) => {
    response.status(200).json({ data: { status: "ok" } });
  });

  app.get("/api/v1/ready", async (_request, response, next) => {
    try {
      await databaseCheck();
      response.status(200).json({ data: { status: "ready" } });
    } catch {
      next(
        new ApiError(
          503,
          "DATABASE_UNAVAILABLE",
          "La base de données est indisponible.",
        ),
      );
    }
  });

  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openApiDocument));
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export const app = createApp();

export const port = env.PORT;
