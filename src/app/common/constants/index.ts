export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 100;
export const SCAN_TIMEOUT_MS = 15000;
export const SCAN_BATCH_CONCURRENCY = 5;
export const CACHE_TTL_SECONDS = 300;
export const HTTP_METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"] as const;
export type HttpMethod = (typeof HTTP_METHODS)[number];
