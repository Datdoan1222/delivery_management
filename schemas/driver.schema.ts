import { GenderEnum } from '@/types/gender.enum';
import { TransactionTypeEnum } from '@/types/manager.type';
import z from 'zod';

/**
 * Search params for drivers page
 * @param areaId - Area ID
 * @param q - Search query
 * @param page - Page number
 * @param limit - Number of items per page
 */
export const driverSearchParamsSchema = z.object({
  areaId: z.coerce.number().optional(),
  q: z.string().optional(),
  page: z.coerce.number().optional(),
  limit: z.coerce.number().optional(),
  input: z.string().optional(),
});
export type DriverSearchParams = z.infer<typeof driverSearchParamsSchema>;

const imageSchema = z
  .custom<File>((file) => file instanceof File, {
    message: 'Tệp không hợp lệ',
  })
  .refine((file) => file.size > 0, {
    message: 'Bắt buộc chọn tệp',
  })
  .refine((file) => file.type.startsWith('image/'), {
    message: 'Chỉ chấp nhận tệp ảnh (PNG, JPG, JPEG)',
  })
  .refine((file) => file.size <= 5 * 1024 * 1024, {
    message: 'Kích thước tối đa là 5MB',
  });
export const createDriverSchema = z.object({
  areaId: z.coerce.number().gte(1, {
    message: 'Khu vực không được để trống',
  }),
  idCard: z.string().min(1, {
    message: 'Căn cước công dân không được để trống',
  }),
  fullName: z.string().min(1, {
    message: 'Họ và tên không được để trống',
  }),
  phone: z.string().min(1, {
    message: 'Số điện thoại không được để trống',
  }),
  password: z.string().min(6, {
    message: 'Mật khẩu phải có ít nhất 6 ký tự',
  }),
  gender: z.enum(GenderEnum, {
    error: () => ({ message: 'Chọn giới tính không hợp lệ' }),
  }),
  image: imageSchema,
});

export type CreateDriverData = z.infer<typeof createDriverSchema>;

const imageUpdateSchema = z
  .custom<File | string>(
    (file) => {
      return typeof file === 'string' || file instanceof File;
    },
    {
      message: 'Tệp không hợp lệ',
    },
  )
  .refine(
    (file) => {
      if (typeof file === 'string') return true; // Bỏ qua nếu là URL string
      return file.size > 0;
    },
    {
      message: 'Bắt buộc chọn tệp',
    },
  )
  .refine(
    (file) => {
      if (typeof file === 'string') return true;
      return file.type.startsWith('image/');
    },
    {
      message: 'Chỉ chấp nhận tệp ảnh (PNG, JPG, JPEG)',
    },
  )
  .refine(
    (file) => {
      if (typeof file === 'string') return true;
      return file.size <= 5 * 1024 * 1024;
    },
    {
      message: 'Kích thước tối đa là 5MB',
    },
  );

export const updateDriverSchema = z.object({
  deliverId: z.coerce.number().gte(1, {
    message: 'Mã tài xế không được để trống',
  }),
  areaId: z.coerce.number().gte(1, {
    message: 'Khu vực không được để trống',
  }),
  idCard: z.string().min(1, {
    message: 'Căn cước công dân không được để trống',
  }),
  fullName: z.string().min(1, {
    message: 'Họ và tên không được để trống',
  }),
  phone: z.string().min(1, {
    message: 'Số điện thoại không được để trống',
  }),
  gender: z.enum(GenderEnum, {
    error: () => ({ message: 'Chọn giới tính không hợp lệ' }),
  }),
  image: imageUpdateSchema,
});

export type UpdateDriverData = z.infer<typeof updateDriverSchema>;

export const UpdateDriverSchema = z.object({
  deliverId: z.coerce.number().gte(1, {
    message: 'Mã tài xế không được để trống',
  }),
  areaId: z.coerce.number().gte(1, {
    message: 'Khu vực không được để trống',
  }),
  idCard: z.string().min(1, {
    message: 'Căn cước công dân không được để trống',
  }),
  fullName: z.string().min(1, {
    message: 'Họ và tên không được để trống',
  }),
  phone: z.string().min(1, {
    message: 'Số điện thoại không được để trống',
  }),
  gender: z.enum(GenderEnum, {
    error: () => ({ message: 'Giới tính không hợp lệ' }),
  }),
  image: z.union([
    z.string().url(), // URL đã tồn tại (khi cập nhật)
    z.instanceof(File), // File mới được upload
  ]),
});
export type UpdateDriverFormData = z.infer<typeof UpdateDriverSchema>;

export const changePointDriverReqSchema = z.object({
  driverId: z.number(),
  point: z.number().int('Số điểm phải là số nguyên').gte(1, { message: 'Số điểm phải lớn hơn 0' }),
  type: z.enum(
    TransactionTypeEnum,
    'Loại giao dịch không hợp lệ. Chỉ chấp nhận DEPOSIT hoặc WITHDRAW.',
  ),
});

export type ChangeDriverPointData = z.infer<typeof changePointDriverReqSchema>;

export const pointDriverTransactionSchema = z.object({
  deliverId: z.coerce.number(),
  point: z.number().int().positive(),
  type: z.enum(TransactionTypeEnum),
});

export type PointDriverTransactionData = z.infer<typeof pointDriverTransactionSchema>;

export const changePasswordDriverSchema = z.object({
  deliverId: z.coerce.number().gte(1, {
    message: 'Mã tài xế không được để trống',
  }),
  password: z.string().min(6, {
    message: 'Mật khẩu phải có ít nhất 6 ký tự',
  }),
});

export type ChangePasswordDriverData = z.infer<typeof changePasswordDriverSchema>;
