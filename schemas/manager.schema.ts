import { paginationSchema } from '@/schemas/global.schema';
import { TransactionTypeEnum } from '@/types/manager.type';
import { z } from 'zod';

export const managerSearchParamsSchema = paginationSchema;

export type ManagerSearchParams = z.infer<typeof managerSearchParamsSchema>;

export const reqPointManagerSchema = z.object({
  amount: z
    .number({
      error: 'Điểm không hợp lệ',
    })
    .int()
    .positive({
      message: 'Nhập điểm lớn hơn 0',
    }),
  type: z.enum(TransactionTypeEnum, {
    error: 'Loại giao dịch không hợp lệ',
  }),
});

export type ReqPointManagerData = z.infer<typeof reqPointManagerSchema>;


//--- api vừa nạp/rút điểm cho khu vực ---
export const transactionPointAreaSchema = z.object({
  managerId: z.coerce.number(),
  point: z.coerce.number(),
  type: z.enum(TransactionTypeEnum),
});

export type TransactionPointAreaData = z.infer<typeof transactionPointAreaSchema>;

export const createManagerSchema = z.object({
  username: z.string().min(1, { message: 'Tên đăng nhập không được để trống' }),
  password: z.string().min(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự' }),
  phone: z
    .string()
    .min(1, { message: 'Số điện thoại không được để trống' })
    .transform((val) => val.trim()),
  name: z
    .string()
    .min(1, { message: 'Tên khu vực không được để trống' })
    .transform((val) => val.trim()),
  parent: z
    .string()
    .min(1, { message: 'Tên tỉnh không được  để trống' })
    .transform((val) => val.trim()),
});

export type CreateManagerData = z.infer<typeof createManagerSchema>;

export const updateManagerSchema = z.object({
  managerId: z.coerce.number().int().positive(),
  username: z.string().optional(),
  password: z.string().optional(),
  phone: z.string().optional(),
});

export type UpdateManagerData = z.infer<typeof updateManagerSchema>;
