import type { Request, Response } from "express";
import { asyncHandler } from "../../common/helpers/asyncHandler.js";
import * as projectService from "./project.service.js";

export const create = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const body = req.body as Parameters<typeof projectService.createProject>[0];
  const project = await projectService.createProject(body);
  res.status(201).json(project);
});

export const getById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const projectId = req.params.projectId as string;
  const project = await projectService.getProjectById(projectId);
  if (!project) {
    const err = new Error("Project not found") as Error & { code: string };
    err.code = "NOT_FOUND";
    throw err;
  }
  res.json(project);
});

export const update = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const projectId = req.params.projectId as string;
  const body = req.body as Parameters<typeof projectService.updateProject>[1];
  const project = await projectService.updateProject(projectId, body);
  if (!project) {
    const err = new Error("Project not found") as Error & { code: string };
    err.code = "NOT_FOUND";
    throw err;
  }
  res.json(project);
});

export const remove = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const projectId = req.params.projectId as string;
  const deleted = await projectService.deleteProject(projectId);
  if (!deleted) {
    const err = new Error("Project not found") as Error & { code: string };
    err.code = "NOT_FOUND";
    throw err;
  }
  res.status(204).send();
});

export const list = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const page = (req.query.page as number | undefined) ?? 1;
  const limit = (req.query.limit as number | undefined) ?? 20;
  const result = await projectService.listProjects(page, limit);
  res.json(result);
});
