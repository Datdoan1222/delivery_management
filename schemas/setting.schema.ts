import { OrderTypeEnum } from '@/types/order.enum';
import { SurchargeTypeEnum } from '@/types/setting';
import { z } from 'zod';

export const searchSettingParamsSchema = z.object({
  areaId: z.coerce.number().optional(),
  settingId: z.coerce.number().optional(),
});

export type SearchSettingParams = z.infer<typeof searchSettingParamsSchema>;

export const updateDistanceSearchParamsSchema = z.object({
  type: z.enum(OrderTypeEnum).default(OrderTypeEnum.FOOD),
});

export type UpdateDistanceSearchParams = z.infer<typeof updateDistanceSearchParamsSchema>;

export const updateShipperChargeReqSchema = z.object({
  id: z.number(),
  deliverFee: z.number(),
  deliverFeePct: z
    .number()
    .min(10, 'Phần trăm phí vận chuyển phải từ hơn 10%')
    .max(85, 'Phần trăm phí vận chuyển phải từ 85% trở xuống'),
  type: z.enum(OrderTypeEnum),
});

export type UpdateShipperChargeData = z.infer<typeof updateShipperChargeReqSchema>;

export const updateSettingReqSchema = z.object({
  id: z.number(),
  openFullTime: z.boolean().optional(),
  isNight: z.boolean().optional(),
  isRain: z.boolean().optional(),
  hotline: z.string().optional(),
  fanpage: z.string().optional(),
  startNightTime: z.date().optional(),
  endNightTime: z.date().optional(),
  nightFee: z.number().optional(),
  rainFee: z.number().optional(),
  numberStores: z.number().optional(),
  numberRadius: z.number().optional(),
});



export type UpdateSettingData = z.infer<typeof updateSettingReqSchema>;

export const updateSellingFeeReqSchema = z.object({
  id: z.number(),
  price: z.number(),
  pricePct: z
    .number('Vui lòng nhập phần trăm phí dịch vụ')
    .min(3.5, { message: 'Phần trăm phí dịch vụ phải lớn hơn hoặc bằng 3.5%' })
    .max(85, { message: 'Phần trăm phí dịch vụ phải nhỏ hơn hoặc bằng 85%' }),
  type: z.enum(OrderTypeEnum),
});

export type UpdateSellingFeeData = z.infer<typeof updateSellingFeeReqSchema>;

export const updateDistanceSchema = z.object({
  rates: z
    .array(
      z.object({
        rate: z.union([
          z.number(),
          z.string().transform((val, ctx) => {
            const parsed = Number(val.replace(/[.,]/g, ''));
            if (isNaN(parsed)) {
              ctx.addIssue({
                code: 'custom',
                message: 'Invalid number format',
              });
              return z.NEVER;
            }
            return parsed;
          }),
        ]),
        id: z.number(),
      }),
    )
    .length(10),
});

export type UpdateDistanceData = z.infer<typeof updateDistanceSchema>;

export const updateServiceFeeReqSchema = z.object({
  id: z.coerce.number().optional(),
  userServiceFee: z.number().min(1_000, 'Số tiền tối thiểu là 1.000 đồng').optional(),
  type: z.union([z.enum(['FOOD', 'DELIVERY', 'TRANSPORTATION']), z.string()]),
});

export type UpdateServiceFeeData = z.infer<typeof updateServiceFeeReqSchema>;

export const updateSurchargeReqSchema = z.object({
  id: z.number(),
  value: z.number(),
  type: z.enum(SurchargeTypeEnum),
  endNightTime: z.coerce.date(),
  startNightTime: z.coerce.date(),
});

export type UpdateSurchargeReqPayload = z.infer<typeof updateSurchargeReqSchema>;
