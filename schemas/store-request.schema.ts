import { paginationSchema } from '@/schemas/global.schema';
import { z } from 'zod';

export const storeRequestsSearchParamsSchema = paginationSchema.extend({
  areaId: z.coerce.number().optional(),
});

export type StoreRequestsSearchParams = z.infer<typeof storeRequestsSearchParamsSchema>;
