import mongoose from "mongoose";
import { Endpoint, type IEndpoint } from "./endpoint.model.js";
import { DEFAULT_LIMIT, DEFAULT_PAGE, MAX_LIMIT } from "../../common/constants/index.js";
import type { PaginatedResult } from "../../common/types/index.js";
import type { CreateEndpointBody, UpdateEndpointBody } from "./endpoint.validation.js";

export async function createEndpoint(data: CreateEndpointBody): Promise<IEndpoint> {
  const doc = await Endpoint.create({
    projectId: new mongoose.Types.ObjectId(data.projectId),
    path: data.path,
    method: data.method,
    name: data.name,
    payload: data.payload,
    headers: data.headers,
  });
  return doc.toObject();
}

export async function getEndpointById(endpointId: string): Promise<IEndpoint | null> {
  if (!mongoose.isValidObjectId(endpointId)) return null;
  const doc = await Endpoint.findById(endpointId).lean();
  return doc ?? null;
}

export async function getEndpointsByProjectId(
  projectId: string,
  page: number = DEFAULT_PAGE,
  limit: number = DEFAULT_LIMIT
): Promise<PaginatedResult<IEndpoint>> {
  const safeLimit = Math.min(limit, MAX_LIMIT);
  if (!mongoose.isValidObjectId(projectId)) {
    return { data: [], total: 0, page: 1, limit: safeLimit, totalPages: 0 };
  }
  const skip = (page - 1) * safeLimit;
  const [data, total] = await Promise.all([
    Endpoint.find({ projectId: new mongoose.Types.ObjectId(projectId) })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(safeLimit)
      .lean(),
    Endpoint.countDocuments({ projectId: new mongoose.Types.ObjectId(projectId) }),
  ]);
  return {
    data,
    total,
    page,
    limit: safeLimit,
    totalPages: Math.ceil(total / safeLimit),
  };
}

export async function updateEndpoint(
  endpointId: string,
  data: UpdateEndpointBody
): Promise<IEndpoint | null> {
  if (!mongoose.isValidObjectId(endpointId)) return null;
  const doc = await Endpoint.findByIdAndUpdate(
    endpointId,
    { $set: data },
    { new: true, runValidators: true }
  ).lean();
  return doc ?? null;
}

export async function deleteEndpoint(endpointId: string): Promise<boolean> {
  if (!mongoose.isValidObjectId(endpointId)) return false;
  const result = await Endpoint.findByIdAndDelete(endpointId);
  return result !== null;
}

export async function getEndpointsByIds(endpointIds: string[]): Promise<IEndpoint[]> {
  const ids = endpointIds
    .filter((id) => mongoose.isValidObjectId(id))
    .map((id) => new mongoose.Types.ObjectId(id));
  if (ids.length === 0) return [];
  const docs = await Endpoint.find({ _id: { $in: ids } }).lean();
  return docs;
}
