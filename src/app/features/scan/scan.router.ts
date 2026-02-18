import { Router } from "express";
import { validateBody, validateParams, validateQuery } from "../../common/middlewares/validate.js";
import { createScanRateLimiter } from "../../common/middlewares/rateLimit.js";
import * as scanController from "./scan.controller.js";
import {
  runScanSchema,
  scanSessionIdParamSchema,
  projectIdParamSchema,
  listScanHistoryQuerySchema,
} from "./scan.validation.js";

const router = Router();
const scanRateLimiter = createScanRateLimiter();

router.post(
  "/run",
  scanRateLimiter,
  validateBody(runScanSchema.shape.body),
  scanController.runScan
);

router.get(
  "/:scanSessionId",
  validateParams(scanSessionIdParamSchema),
  scanController.getById
);

router.get(
  "/project/:projectId/history",
  validateParams(projectIdParamSchema),
  validateQuery(listScanHistoryQuerySchema),
  scanController.listHistory
);

export const scanRouter = router;
