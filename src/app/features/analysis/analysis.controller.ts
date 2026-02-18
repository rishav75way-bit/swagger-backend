import type { Request, Response } from "express";
import { asyncHandler } from "../../common/helpers/asyncHandler.js";
import * as analysisService from "./analysis.service.js";

export const getHealth = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const projectId = req.params.projectId as string;
  const metrics = await analysisService.getHealthMetrics(projectId);
  res.json(metrics);
});
