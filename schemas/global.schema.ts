import { z } from "zod";

export const paginationSchema = z.object({
  limit: z.coerce.number().int().positive().max(1000).default(10),
  page: z.coerce.number().int().positive().default(1),
  order: z.enum(['asc', 'desc']).default('desc'), // Default to ascending order
  q: z.string().optional(), // Optional
});

export type PaginationParams = z.infer<typeof paginationSchema>;