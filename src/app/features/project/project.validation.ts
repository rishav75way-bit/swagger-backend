import { z } from "zod";

export const createProjectSchema = z.object({
  body: z.object({
    baseUrl: z.string().url(),
    name: z.string().min(1).max(200),
  }),
});

export const updateProjectSchema = z.object({
  body: z.object({
    baseUrl: z.string().url().optional(),
    name: z.string().min(1).max(200).optional(),
  }),
});

export const projectIdParamSchema = z.object({
  projectId: z.string().regex(/^[0-9a-fA-F]{24}$/),
});

export const listProjectsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
});

export type CreateProjectBody = z.infer<typeof createProjectSchema>["body"];
export type UpdateProjectBody = z.infer<typeof updateProjectSchema>["body"];
