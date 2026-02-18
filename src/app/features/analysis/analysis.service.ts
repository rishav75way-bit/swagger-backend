import mongoose from "mongoose";
import { ScanSession } from "../scan/scan.model.js";
import { Endpoint } from "../endpoint/endpoint.model.js";
import type { HealthMetric } from "../../common/types/index.js";

export async function getHealthMetrics(projectId: string): Promise<HealthMetric[]> {
  if (!mongoose.isValidObjectId(projectId)) return [];
  const latestSession = await ScanSession.findOne({
    projectId: new mongoose.Types.ObjectId(projectId),
  })
    .sort({ createdAt: -1 })
    .lean();
  if (!latestSession || !latestSession.results.length) return [];
  const endpointIds = latestSession.results.map((r) => r.endpointId);
  const endpoints = await Endpoint.find({ _id: { $in: endpointIds } })
    .lean();
  const endpointMap = new Map(endpoints.map((e) => [e._id.toString(), e]));
  const failureCountByEndpoint = new Map<string, number>();
  for (const result of latestSession.results) {
    const id = result.endpointId.toString();
    const prev = failureCountByEndpoint.get(id) ?? 0;
    if (!result.success) failureCountByEndpoint.set(id, prev + 1);
  }
  return latestSession.results.map((r) => {
    const ep = endpointMap.get(r.endpointId.toString());
    return {
      endpointId: r.endpointId.toString(),
      endpointPath: ep?.path ?? "",
      method: ep?.method ?? "GET",
      lastStatus: r.status,
      lastDurationMs: r.durationMs,
      failureCount: failureCountByEndpoint.get(r.endpointId.toString()) ?? 0,
      warnings: r.anomalies,
    };
  });
}
