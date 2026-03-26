import { z } from 'zod';
import { paginationSchema } from './global.schema';

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const productSearchParamsSchema = paginationSchema.extend({
  storeId: z.number().optional(),
  q: z.string().optional(),
  order: z.enum(['asc', 'desc']).default('desc'),
  categoryItemId: z.coerce.number().optional(),
  storeMenuId: z.coerce.number().optional(),
});

const fileSchema = z
  .any()
  .refine(
    (value) =>
      value === undefined ||
      (typeof File !== 'undefined' && value instanceof File) ||
      (typeof Blob !== 'undefined' && value instanceof Blob),
    'Tệp tải lên không hợp lệ',
  )
  .optional();

export const productUpdateFormSchema = z
  .object({
    name: z.string().trim().min(1, 'Vui lòng nhập tên sản phẩm'),
    description: z
      .string()
      .max(2000, 'Mô tả không được vượt quá 2000 ký tự')
      .optional()
      .transform((value) => {
        if (value === undefined) return undefined;
        const trimmed = value.trim();
        return trimmed.length ? trimmed : undefined;
      }),
    price: z.number().refine((value) => value >= 0, {
      message: 'Giá bán phải lớn hơn hoặc bằng 0',
    }),
    salePrice: z
      .number()
      .nullable()
      .optional()
      .refine((value) => value === undefined || value === null || value >= 0, {
        message: 'Giá khuyến mãi phải lớn hơn hoặc bằng 0',
      }),
    quantity: z
      .number()
      .nullable()
      .optional()
      .refine((value) => value === undefined || value === null || Number.isInteger(value), {
        message: 'Số lượng phải là số nguyên',
      })
      .refine((value) => value === undefined || value === null || value >= 0, {
        message: 'Số lượng phải lớn hơn hoặc bằng 0',
      }),
    limitedFlashSaleQuantity: z
      .number()
      .nullable()
      .optional()
      .refine((value) => value === undefined || value === null || Number.isInteger(value), {
        message: 'Số lượng phải là số nguyên',
      })
      .refine((value) => value === undefined || value === null || value >= 0, {
        message: 'Giới hạn khuyến mãi phải lớn hơn hoặc bằng 0',
      }),
    categoryItemId: z.number().int().positive().optional(),
    storeMenuId: z.number().int().positive().optional(),
    startDate: z.string().regex(dateRegex, 'Ngày bắt đầu không hợp lệ').optional(),
    endDate: z.string().regex(dateRegex, 'Ngày kết thúc không hợp lệ').optional(),
    imageFile: fileSchema,
  })
  .refine(
    (data) =>
      data.salePrice === undefined ||
      data.salePrice === null ||
      data.salePrice === 0 ||
      (typeof data.salePrice === 'number' && data.salePrice <= data.price),
    {
      path: ['salePrice'],
      message: 'Giá khuyến mãi phải nhỏ hơn hoặc bằng giá bán',
    },
  )
  .refine(
    (data) =>
      !data.startDate ||
      !data.endDate ||
      new Date(data.startDate).getTime() <= new Date(data.endDate).getTime(),
    {
      path: ['endDate'],
      message: 'Ngày kết thúc phải sau hoặc bằng ngày bắt đầu',
    },
  );

export type ProductSearchParams = z.infer<typeof productSearchParamsSchema>;
export type ProductUpdateFormValues = z.infer<typeof productUpdateFormSchema>;
