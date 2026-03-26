import z from 'zod';
import { paginationSchema } from '@/schemas/global.schema';

export const notificationSearchParamsSchema = paginationSchema.extend({
  areaId: z.coerce.number().optional(),
});

export type NotificationSearchParams = z.infer<typeof notificationSearchParamsSchema>;

export const createNotificationSchema = z.object({
  areaId: z
    .number({
      error: 'Khu vực không hợp lệ',
    })
    .int()
    .positive({
      message: 'Chọn khu vực',
    }),
  title: z.string().nonempty({
    message: 'Nhập tiêu đề',
  }),
  body: z.string().nonempty({
    message: 'Nhập nội dung',
  }),
  image: z.custom<File>((val) => val instanceof File, {
    message: 'Chọn hình ảnh',
  }),
});

export type CreateNotificationFormData = z.infer<typeof createNotificationSchema>;



export const updateNotificationSchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc').max(100, 'Tiêu đề không được vượt quá 100 ký tự'),
  body: z
    .string()
    .min(1, 'Nội dung là bắt buộc')
    .max(500, 'Nội dung không được vượt quá 500 ký tự'),
  image: z.union([z.instanceof(File), z.string()]).optional(),
  areaId: z.coerce.number().min(1, 'Khu vực là bắt buộc'),
});

export type UpdateNotificationData = z.infer<typeof updateNotificationSchema>;
