import { z } from 'zod';

const baseParamsSchema = z.object({
  from: z.string().optional(),
  to: z.string().optional(),
});

export const analyticTotalParamsSchema = z
  .object({
    areaId: z.coerce.number().optional(),
  })
  .extend(baseParamsSchema.shape);

export type AnalyticTotalParams = z.infer<typeof analyticTotalParamsSchema>;

export const analyticStoreParamsSchema = z
  .object({
    storeId: z.coerce.number().optional(),
    areaId: z.coerce.number().optional(),
  })
  .extend(baseParamsSchema.shape);

export type AnalyticStoreParams = z.infer<typeof analyticStoreParamsSchema>;

export const analyticDriverParamsSchema = z
  .object({
    driverId: z.coerce.number().optional(),
    input: z.string().optional(),
    areaId: z.coerce.number().optional(),
  })
  .extend(baseParamsSchema.shape);

export type AnalyticDriverParams = z.infer<typeof analyticDriverParamsSchema>;
