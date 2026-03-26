import { paginationSchema } from '@/schemas/global.schema';
import z from 'zod';

export const bannerSearchParamsSchema = paginationSchema.extend({
  areaId: z.coerce.number().optional(),
});

export type BannerSearchParams = z.infer<typeof bannerSearchParamsSchema>;

const imageSchema = z
  .custom<File>((file) => file instanceof File, {
    message: 'Tệp không hợp lệ',
  })
  .refine((file) => file.size > 0, {
    message: 'Bắt buộc chọn tệp',
  })
  .refine((file) => file.type.startsWith('image/'), {
    message: 'Chỉ chấp nhận tệp ảnh (PNG, JPG, JPEG, WEBP)',
  })
  .refine((file) => file.size <= 5 * 1024 * 1024, {
    message: 'Kích thước tối đa là 5MB',
  });

export const createBannerReqSchema = z.object({
  areaId: z.coerce.number().gte(1, {
    message: 'Khu vực không được để trống',
  }),
  title: z.string().min(1, {
    message: 'Tiêu đề không được để trống',
  }),
  type: z.string().min(1, {
    message: 'Loại không được để trống',
  }),
  image: imageSchema,
  link_store: z.string().optional().default(''),
});

export type CreateBannerData = z.infer<typeof createBannerReqSchema>;

export const bannerUpdateReqSchema = z.object({
  bannerId: z.number(),
  title: z.string().min(1, { message: 'Tiêu đề là bắt buộc' }),
  type: z.string().min(1, { message: 'Loại banner là bắt buộc' }),
  image: z.union([
    z.string(), // URL đã tồn tại (khi cập nhật)
    z.instanceof(File), // File mới được upload
  ]),
  link_store: z.string(),
});

export type BannerUpdateData = z.infer<typeof bannerUpdateReqSchema>;
