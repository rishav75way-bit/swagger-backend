import type { Request, Response } from "express";
import { asyncHandler } from "../../common/helpers/asyncHandler.js";
import * as endpointService from "./endpoint.service.js";

export const create = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const body = req.body as Parameters<typeof endpointService.createEndpoint>[0];
  const endpoint = await endpointService.createEndpoint(body);
  res.status(201).json(endpoint);
});

export const getById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const endpointId = req.params.endpointId as string;
  const endpoint = await endpointService.getEndpointById(endpointId);
  if (!endpoint) {
    const err = new Error("Endpoint not found") as Error & { code: string };
    err.code = "NOT_FOUND";
    throw err;
  }
  res.json(endpoint);
});

export const listByProject = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const projectId = req.params.projectId as string;
  const page = (req.query.page as number | undefined) ?? 1;
  const limit = (req.query.limit as number | undefined) ?? 20;
  const result = await endpointService.getEndpointsByProjectId(projectId, page, limit);
  res.json(result);
});

export const update = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const endpointId = req.params.endpointId as string;
  const body = req.body as Parameters<typeof endpointService.updateEndpoint>[1];
  const endpoint = await endpointService.updateEndpoint(endpointId, body);
  if (!endpoint) {
    const err = new Error("Endpoint not found") as Error & { code: string };
    err.code = "NOT_FOUND";
    throw err;
  }
  res.json(endpoint);
});

export const remove = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const endpointId = req.params.endpointId as string;
  const deleted = await endpointService.deleteEndpoint(endpointId);
  if (!deleted) {
    const err = new Error("Endpoint not found") as Error & { code: string };
    err.code = "NOT_FOUND";
    throw err;
  }
  res.status(204).send();
});
