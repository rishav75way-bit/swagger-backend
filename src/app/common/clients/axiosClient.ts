import axios, { type AxiosInstance } from "axios";
import { SCAN_TIMEOUT_MS } from "../constants/index.js";
import type { ScanResponseCapture } from "../types/index.js";

export function createScanClient(): AxiosInstance {
  return axios.create({
    timeout: SCAN_TIMEOUT_MS,
    validateStatus: () => true,
    maxRedirects: 3,
  });
}

export async function executeScanRequest(
  client: AxiosInstance,
  method: string,
  url: string,
  headers?: Record<string, string>,
  body?: unknown
): Promise<ScanResponseCapture> {
  const start = Date.now();
  const response = await client.request({
    method: method.toUpperCase(),
    url,
    headers: headers ?? {},
    data: body,
  });
  const durationMs = Date.now() - start;
  const responseHeaders: Record<string, string> = {};
  for (const [key, value] of Object.entries(response.headers)) {
    if (typeof value === "string") responseHeaders[key] = value;
  }
  return {
    status: response.status,
    headers: responseHeaders,
    body: response.data,
    durationMs,
  };
}
