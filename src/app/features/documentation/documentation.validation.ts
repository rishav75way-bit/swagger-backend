import { z } from "zod";

export const scanSessionIdParamSchema = z.object({
  scanSessionId: z.string().regex(/^[0-9a-fA-F]{24}$/),
});
