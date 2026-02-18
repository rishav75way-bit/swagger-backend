import type { Request, Response, NextFunction } from "express";
import type { ApiErrorBody, ApiErrorCode } from "../types/index.js";
import { getEnv } from "../config/env.js";

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const env = getEnv();
  const body: ApiErrorBody = {
    code: "INTERNAL_ERROR",
    message: "An unexpected error occurred",
  };

  if (err && typeof err === "object" && "code" in err && typeof (err as { code: string }).code === "string") {
    const code = (err as { code: ApiErrorCode }).code;
    const knownCodes: ApiErrorCode[] = [
      "VALIDATION_ERROR",
      "NOT_FOUND",
      "CONFLICT",
      "RATE_LIMIT",
      "SCAN_ERROR",
      "GEMINI_ERROR",
      "INTERNAL_ERROR",
    ];
    if (knownCodes.includes(code)) {
      body.code = code;
      const errObj = err as { message?: string; details?: unknown };
      body.message = typeof errObj.message === "string" ? errObj.message : body.message;
      body.details = errObj.details;
    }
  }

  if (err instanceof Error && body.code === "INTERNAL_ERROR") {
    body.message = env.NODE_ENV === "production" ? "An unexpected error occurred" : err.message;
    if (env.NODE_ENV !== "production") body.details = err.stack;
  }

  const statusMap: Record<ApiErrorCode, number> = {
    VALIDATION_ERROR: 400,
    NOT_FOUND: 404,
    CONFLICT: 409,
    RATE_LIMIT: 429,
    SCAN_ERROR: 422,
    GEMINI_ERROR: 502,
    INTERNAL_ERROR: 500,
  };
  const status = statusMap[body.code];
  res.status(status).json(body);
}
