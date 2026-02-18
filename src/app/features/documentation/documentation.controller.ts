import type { Request, Response } from "express";
import { asyncHandler } from "../../common/helpers/asyncHandler.js";
import * as documentationService from "./documentation.service.js";

export const generateForScan = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const scanSessionId = req.params.scanSessionId as string;
  const docs = await documentationService.generateDocsForScanSession(scanSessionId);
  res.json(docs);
});

export const exportMarkdown = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const scanSessionId = req.params.scanSessionId as string;
  const { markdown, filename } = await documentationService.getMarkdownExport(scanSessionId);
  res.setHeader("Content-Type", "text/markdown");
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
  res.send(markdown);
});
