import type { Request, Response } from "express";
import { asyncHandler } from "../../common/helpers/asyncHandler.js";
import * as scanService from "./scan.service.js";

export const runScan = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const body = req.body as Parameters<typeof scanService.runScan>[0];
  const session = await scanService.runScan(body);
  res.status(201).json(session);
});

export const getById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const scanSessionId = req.params.scanSessionId as string;
  const session = await scanService.getScanSessionById(scanSessionId);
  if (!session) {
    const err = new Error("Scan session not found") as Error & { code: string };
    err.code = "NOT_FOUND";
    throw err;
  }
  res.json(session);
});

export const listHistory = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const projectId = req.params.projectId as string;
  const page = (req.query.page as number | undefined) ?? 1;
  const limit = (req.query.limit as number | undefined) ?? 20;
  const result = await scanService.listScanHistoryByProject(projectId, page, limit);
  res.json(result);
});
