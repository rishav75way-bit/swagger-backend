import mongoose from "mongoose";
import { Project, type IProject } from "./project.model.js";
import { DEFAULT_LIMIT, DEFAULT_PAGE, MAX_LIMIT } from "../../common/constants/index.js";
import type { PaginatedResult } from "../../common/types/index.js";
import type { CreateProjectBody, UpdateProjectBody } from "./project.validation.js";

export async function createProject(data: CreateProjectBody): Promise<IProject> {
  const doc = await Project.create({
    baseUrl: data.baseUrl,
    name: data.name,
  });
  return doc.toObject();
}

export async function getProjectById(projectId: string): Promise<IProject | null> {
  if (!mongoose.isValidObjectId(projectId)) return null;
  const doc = await Project.findById(projectId).lean();
  return doc ?? null;
}

export async function updateProject(
  projectId: string,
  data: UpdateProjectBody
): Promise<IProject | null> {
  if (!mongoose.isValidObjectId(projectId)) return null;
  const doc = await Project.findByIdAndUpdate(
    projectId,
    { $set: data },
    { new: true, runValidators: true }
  ).lean();
  return doc ?? null;
}

export async function deleteProject(projectId: string): Promise<boolean> {
  if (!mongoose.isValidObjectId(projectId)) return false;
  const result = await Project.findByIdAndDelete(projectId);
  return result !== null;
}

export async function listProjects(
  page: number = DEFAULT_PAGE,
  limit: number = DEFAULT_LIMIT
): Promise<PaginatedResult<IProject>> {
  const safeLimit = Math.min(limit, MAX_LIMIT);
  const skip = (page - 1) * safeLimit;
  const [data, total] = await Promise.all([
    Project.find().sort({ createdAt: -1 }).skip(skip).limit(safeLimit).lean(),
    Project.countDocuments(),
  ]);
  return {
    data,
    total,
    page,
    limit: safeLimit,
    totalPages: Math.ceil(total / safeLimit),
  };
}
