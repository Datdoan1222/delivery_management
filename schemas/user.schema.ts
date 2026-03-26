import z from 'zod';
import { paginationSchema } from '@/schemas/global.schema';

export const createUserSchema = z.object({
  phone: z
    .string()
    .min(1, { message: 'Số điện thoại không được để trống' })
    .regex(/^[0-9]{10,11}$/, {
      message: 'Số điện thoại phải có từ 10 đến 11 chữ số',
    }),

  password: z.string().min(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự' }),
  areaId: z.coerce.number().int().positive().optional(),
  hasShopDirectly: z.boolean().default(false), // Added shop confirmation field
});

export type CreateUserData = z.infer<typeof createUserSchema>;


export const convertUserToStoreFunctionSchema = z.object({
  userId: z.coerce.number().int().positive(),
  areaId: z.coerce.number().int().positive(),
});

export type ConvertUserToStoreFunctionData = z.infer<typeof convertUserToStoreFunctionSchema>;

export const userSearchParamsSchema = paginationSchema.extend({
  areaId: z.coerce.number().int().positive().optional(),
});

export type UserSearchParams = z.infer<typeof userSearchParamsSchema>;


export const depositCoinUserSchema = z.object({
  userId: z.coerce.number().int().positive(),
  coin: z.number().int().positive(),
});

export type DepositCoinUserData = z.infer<typeof depositCoinUserSchema>;
