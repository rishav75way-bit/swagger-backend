import { z } from "zod";

export const runScanSchema = z.object({
  body: z.object({
    projectId: z.string().regex(/^[0-9a-fA-F]{24}$/),
    endpointIds: z.array(z.string().regex(/^[0-9a-fA-F]{24}$/)).min(1).max(50),
  }),
});

export const scanSessionIdParamSchema = z.object({
  scanSessionId: z.string().regex(/^[0-9a-fA-F]{24}$/),
});

export const projectIdParamSchema = z.object({
  projectId: z.string().regex(/^[0-9a-fA-F]{24}$/),
});

export const listScanHistoryQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
});

export type RunScanBody = z.infer<typeof runScanSchema>["body"];
