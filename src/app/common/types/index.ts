export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "NOT_FOUND"
  | "CONFLICT"
  | "RATE_LIMIT"
  | "SCAN_ERROR"
  | "GEMINI_ERROR"
  | "INTERNAL_ERROR";

export interface ApiErrorBody {
  code: ApiErrorCode;
  message: string;
  details?: unknown;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ScanRequestConfig {
  method: string;
  url: string;
  headers?: Record<string, string>;
  body?: unknown;
  timeoutMs: number;
}

export interface ScanResponseCapture {
  status: number;
  headers: Record<string, string>;
  body: unknown;
  durationMs: number;
}

export interface StructuredScanResult {
  endpointId: string;
  status: number;
  durationMs: number;
  success: boolean;
  responseStructure: unknown;
  anomalies: string[];
}

export interface GeminiDocumentationInput {
  endpointPath: string;
  method: string;
  status: number;
  durationMs: number;
  responseStructure: unknown;
  anomalies: string[];
}

export interface HealthMetric {
  endpointId: string;
  endpointPath: string;
  method: string;
  lastStatus: number;
  lastDurationMs: number;
  failureCount: number;
  warnings: string[];
}
