import type { Request, Response, NextFunction } from "express";
import type { z } from "zod";

export function validateBody<T extends z.ZodType>(schema: T) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const err = new Error("Validation failed") as Error & { code: string; details: unknown };
      err.code = "VALIDATION_ERROR";
      err.details = result.error.flatten();
      next(err);
      return;
    }
    req.body = result.data;
    next();
  };
}

export function validateQuery<T extends z.ZodType>(schema: T) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      const err = new Error("Validation failed") as Error & { code: string; details: unknown };
      err.code = "VALIDATION_ERROR";
      err.details = result.error.flatten();
      next(err);
      return;
    }
    req.query = result.data as Request["query"];
    next();
  };
}

export function validateParams<T extends z.ZodType>(schema: T) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.params);
    if (!result.success) {
      const err = new Error("Validation failed") as Error & { code: string; details: unknown };
      err.code = "VALIDATION_ERROR";
      err.details = result.error.flatten();
      next(err);
      return;
    }
    req.params = result.data as Request["params"];
    next();
  };
}
