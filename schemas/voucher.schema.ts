import { paginationSchema } from '@/schemas/global.schema';
import { z } from 'zod';
export const voucherSearchParamsSchema = paginationSchema.extend({
  q: z.string().optional(), // Search query for voucher code
  phone: z.string().optional(), // Optional
  storeInput: z.string().optional(), // Optional
  areaId: z.coerce.number().optional(), // Optional
  isApp: z.boolean().default(false),
});

export type VoucherSearchParams = z.infer<typeof voucherSearchParamsSchema>;

// Tạo ngày hiện tại và giảm đi 1 ngày
export const createVoucherReqSchema = z
  .object({
    areaId: z.number({}).min(1, {
      message: 'Khu vực không hợp lệ.',
    }),
    code: z.string().min(1, {
      message: 'Mã voucher không được để trống.',
    }),
    value: z.number().min(1, {
      message: 'Giá trị voucher phải lớn hơn 0.',
    }),
    startDate: z.date({
      error: 'Vui lòng chọn ngày bắt đầu áp dụng voucher.',
    }),
    endDate: z.date({
      error: 'Vui lòng chọn ngày kết thúc voucher.',
    }),
    maxUses: z.number().min(1, {
      message: 'Số lượt sử dụng tối đa phải lớn hơn 0.',
    }),
    usePerUser: z.number().min(1, {
      message: 'Số lượt sử dụng mỗi người phải lớn hơn 0.',
    }),
    minOrderValue: z.number({
      error: 'Vui lòng nhập giá trị đơn hàng tối thiểu.',
    }),
    isHidden: z.boolean({
      error: 'Vui lòng chọn trạng thái hiển thị.',
    }),
  })
  .superRefine((data, ctx) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (data.endDate < today) {
      ctx.addIssue({
        path: ['endDate'],
        code: 'custom',
        message: 'Ngày kết thúc không được nhỏ hơn ngày hiện tại.',
      });
    }

    if (data.endDate < data.startDate) {
      ctx.addIssue({
        path: ['endDate'],
        code: 'custom',
        message: 'Ngày kết thúc phải sau hoặc bằng ngày bắt đầu.',
      });
    }
  });

export type CreateVoucherData = z.infer<typeof createVoucherReqSchema>;
