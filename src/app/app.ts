import express from "express";
import cors from "cors";
import { errorMiddleware } from "./common/middlewares/errorMiddleware.js";
import { appRouter } from "./router/index.js";

export function createApp(): express.Express {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: "1mb" }));
  app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));
  app.use("/api", appRouter);
  app.use(errorMiddleware);
  return app;
}
