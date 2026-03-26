import { paginationSchema } from '@/schemas/global.schema';
import { z } from 'zod';

export const deliveryRegionsSearchParamsSchema = paginationSchema.extend({
  areaId: z.coerce.number().int().positive().optional(),
});

export type DeliveryRegionsSearchParams = z.infer<typeof deliveryRegionsSearchParamsSchema>;

export const createDeliveryRegionReqSchema = z.object({
  name: z
    .string()
    .min(1, {
      message: 'Tên khu vực không được để trống',
    })
    .max(100, {
      message: 'Tên khu vực không được vượt quá 100 ký tự',
    }),
  areaId: z.coerce.number().optional(),
  price: z.number().min(0, {
    message: 'Phí giao hàng không được âm',
  }),
});

export type CreateDeliveryRegionData = z.infer<typeof createDeliveryRegionReqSchema>;

export const updateDeliveryRegionReqSchema = z.object({
  deliveryRegionId: z.coerce.number(),
  name: z.string(),
  areaId: z.coerce.number().optional(),
  price: z.number().min(0, {
    message: 'Phí giao hàng không được âm',
  }),
});

export type UpdateDeliveryRegionData = z.infer<typeof updateDeliveryRegionReqSchema>;

export const removeDeliveryRegionReqSchema = z.object({
  deliveryRegionId: z.number(),
});
