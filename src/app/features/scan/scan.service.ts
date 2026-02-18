import mongoose from "mongoose";
import { ScanSession, type IScanSession, type IScanResult } from "./scan.model.js";
import { Project } from "../project/project.model.js";
import { getEndpointsByIds } from "../endpoint/endpoint.service.js";
import { createScanClient, executeScanRequest } from "../../common/clients/axiosClient.js";
import { runBatched } from "../../common/helpers/batch.js";
import { captureResponseStructure } from "../../common/helpers/responseStructure.js";
import { DEFAULT_LIMIT, DEFAULT_PAGE, MAX_LIMIT } from "../../common/constants/index.js";
import type { PaginatedResult } from "../../common/types/index.js";
import type { IEndpoint } from "../endpoint/endpoint.model.js";
import type { RunScanBody } from "./scan.validation.js";

const SLOW_MS = 3000;
const CLIENT_ERROR_MIN = 400;
const SERVER_ERROR_MIN = 500;

function analyzeCapture(
  endpointId: string,
  status: number,
  durationMs: number,
  body: unknown
): IScanResult {
  const structure = captureResponseStructure(body);
  const anomalies: string[] = [];
  if (status >= SERVER_ERROR_MIN) anomalies.push("Server error response");
  else if (status >= CLIENT_ERROR_MIN) anomalies.push("Client error response");
  if (durationMs >= SLOW_MS) anomalies.push(`Slow response (${durationMs}ms)`);
  return {
    endpointId: new mongoose.Types.ObjectId(endpointId),
    status,
    durationMs,
    success: status >= 200 && status < 300,
    responseStructure: structure,
    anomalies,
  };
}

async function scanOneEndpoint(
  baseUrl: string,
  endpoint: IEndpoint
): Promise<IScanResult> {
  const client = createScanClient();
  const url = baseUrl.replace(/\/$/, "") + "/" + endpoint.path.replace(/^\//, "");
  const capture = await executeScanRequest(
    client,
    endpoint.method,
    url,
    endpoint.headers,
    endpoint.payload
  );
  return analyzeCapture(
    endpoint._id.toString(),
    capture.status,
    capture.durationMs,
    capture.body
  );
}

export async function runScan(data: RunScanBody): Promise<IScanSession> {
  const project = await Project.findById(data.projectId).lean();
  if (!project) {
    const err = new Error("Project not found") as Error & { code: string };
    err.code = "NOT_FOUND";
    throw err;
  }
  const endpoints = await getEndpointsByIds(data.endpointIds);
  if (endpoints.length === 0) {
    const err = new Error("No valid endpoints found") as Error & { code: string };
    err.code = "VALIDATION_ERROR";
    throw err;
  }
  const startedAt = new Date();
  const results = await runBatched(endpoints, (ep) =>
    scanOneEndpoint(project.baseUrl, ep)
  );
  const completedAt = new Date();
  const session = await ScanSession.create({
    projectId: new mongoose.Types.ObjectId(data.projectId),
    endpointIds: endpoints.map((e) => e._id),
    results,
    startedAt,
    completedAt,
  });
  return session.toObject();
}

export async function getScanSessionById(scanSessionId: string): Promise<IScanSession | null> {
  if (!mongoose.isValidObjectId(scanSessionId)) return null;
  const doc = await ScanSession.findById(scanSessionId).lean();
  return doc ?? null;
}

export async function listScanHistoryByProject(
  projectId: string,
  page: number = DEFAULT_PAGE,
  limit: number = DEFAULT_LIMIT
): Promise<PaginatedResult<IScanSession>> {
  if (!mongoose.isValidObjectId(projectId)) {
    return {
      data: [],
      total: 0,
      page: 1,
      limit: Math.min(limit, MAX_LIMIT),
      totalPages: 0,
    };
  }
  const safeLimit = Math.min(limit, MAX_LIMIT);
  const skip = (page - 1) * safeLimit;
  const [data, total] = await Promise.all([
    ScanSession.find({ projectId: new mongoose.Types.ObjectId(projectId) })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(safeLimit)
      .lean(),
    ScanSession.countDocuments({ projectId: new mongoose.Types.ObjectId(projectId) }),
  ]);
  return {
    data,
    total,
    page,
    limit: safeLimit,
    totalPages: Math.ceil(total / safeLimit),
  };
}
