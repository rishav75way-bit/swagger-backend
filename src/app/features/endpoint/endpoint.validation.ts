import { z } from "zod";
import { HTTP_METHODS } from "../../common/constants/index.js";

const httpMethodSchema = z.enum(HTTP_METHODS as unknown as [string, ...string[]]);

export const createEndpointSchema = z.object({
  body: z.object({
    projectId: z.string().regex(/^[0-9a-fA-F]{24}$/),
    path: z.string().min(1).max(500),
    method: httpMethodSchema,
    name: z.string().max(200).optional(),
    payload: z.unknown().optional(),
    headers: z.record(z.string()).optional(),
  }),
});

export const updateEndpointSchema = z.object({
  body: z.object({
    path: z.string().min(1).max(500).optional(),
    method: httpMethodSchema.optional(),
    name: z.string().max(200).optional(),
    payload: z.unknown().optional(),
    headers: z.record(z.string()).optional(),
  }),
});

export const endpointIdParamSchema = z.object({
  endpointId: z.string().regex(/^[0-9a-fA-F]{24}$/),
});

export const projectIdParamSchema = z.object({
  projectId: z.string().regex(/^[0-9a-fA-F]{24}$/),
});

export const listEndpointsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
});

export type CreateEndpointBody = z.infer<typeof createEndpointSchema>["body"];
export type UpdateEndpointBody = z.infer<typeof updateEndpointSchema>["body"];
