import { paginationSchema } from '@/schemas/global.schema';
import z from 'zod';

/**
 * @description Search stores parameters
 * @param areaId - Area ID
 * @param page - Page number
 * @param limit - Page size
 * @param q - Search query
 */
export const storeSearchParamsSchema = paginationSchema.extend({
  areaId: z.coerce.number().int().positive().optional(),
});

export type StoreSearchParams = z.infer<typeof storeSearchParamsSchema>;

export const updateStoreSchema = z.object({
  storeId: z.number('ID cửa hàng không hợp lệ'),
  name: z.string().optional(),
  address: z.string().optional(),
  description: z.string().optional(),
  location: z.string().optional(),
  storeServiceFee: z
    .number()
    .nullable()
    .optional()
    .refine((value) => value === null || value === undefined || (value >= 3.5 && value <= 85), {
      message: 'Phí bán hàng phải từ 3.5% đến 85% hoặc để trống',
    }),
  avatar: z
    .union([z.string(), z.instanceof(File)])
    .nullable()
    .optional(),
  background: z
    .union([z.string(), z.instanceof(File)])
    .nullable()
    .optional(),
  status: z.boolean().optional(),
});

export type UpdateStoreFormValues = z.input<typeof updateStoreSchema>;
export type UpdateStoreData = z.infer<typeof updateStoreSchema>;

export const searchStoresParamsSchema = z.object({
  input: z.string().optional(),
  areaId: z.coerce.number().optional(),
});

export type SearchStoresParams = z.infer<typeof searchStoresParamsSchema>;
