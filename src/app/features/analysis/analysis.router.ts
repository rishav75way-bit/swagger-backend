import { Router } from "express";
import { validateParams } from "../../common/middlewares/validate.js";
import * as analysisController from "./analysis.controller.js";
import { projectIdParamSchema } from "./analysis.validation.js";

const router = Router();

router.get(
  "/project/:projectId/health",
  validateParams(projectIdParamSchema),
  analysisController.getHealth
);

export const analysisRouter = router;
