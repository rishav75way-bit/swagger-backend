import { Router } from "express";
import { validateParams } from "../../common/middlewares/validate.js";
import * as documentationController from "./documentation.controller.js";
import { scanSessionIdParamSchema } from "./documentation.validation.js";

const router = Router();

router.get(
  "/scan/:scanSessionId",
  validateParams(scanSessionIdParamSchema),
  documentationController.generateForScan
);

router.get(
  "/scan/:scanSessionId/export/markdown",
  validateParams(scanSessionIdParamSchema),
  documentationController.exportMarkdown
);

export const documentationRouter = router;
