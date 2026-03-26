import { paginationSchema } from '@/schemas/global.schema';
import { z } from 'zod';

export const orderSearchParamsSchema = paginationSchema.extend({
  from: z.string().optional(),
  to: z.string().optional(),
  status: z
    .string()
    .trim()
    .optional()
    .transform((val) => val?.toUpperCase()),
  // nếu type là all thì không trả về type xóa nó khỏi query
  type: z
    .string()
    .trim()
    .optional()
    .transform((val) => {
      if (!val) return undefined;
      const upperVal = val.toUpperCase();
      return upperVal === 'ALL' ? undefined : upperVal;
    }),
  areaId: z.coerce.number().int().positive().optional(),
});

export type OrderSearchParams = z.infer<typeof orderSearchParamsSchema>;
