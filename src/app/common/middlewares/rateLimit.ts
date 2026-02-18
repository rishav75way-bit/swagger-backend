import type { Request, Response, NextFunction } from "express";
import rateLimit from "express-rate-limit";
import { getEnv } from "../config/env.js";

export function createScanRateLimiter() {
  const env = getEnv();
  return rateLimit({
    windowMs: env.SCAN_RATE_LIMIT_WINDOW_MS,
    max: env.SCAN_RATE_LIMIT_MAX,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req: Request, _res: Response, next: NextFunction) => {
      const err = new Error("Too many scan requests") as Error & { code: string };
      err.code = "RATE_LIMIT";
      next(err);
    },
  });
}
