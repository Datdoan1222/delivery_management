import { IBaseEntity } from '@/types/global.type';
import { IArea } from '@/types/area';
import { IStore } from '@/types/store.type';
import { VoucherTypeEnum } from '@/types/voucher-type.enum';
import { VoucherStatusEnum } from '@/types/voucher-status.enum';

export interface Voucher extends IBaseEntity {
  code: string;
  value: number;
  type: VoucherTypeEnum;
  startDate: string;
  endDate: string;
  maxUses: number;
  usePerUser: number;
  usedCount: number;
  status: VoucherStatusEnum;
  isHidden: boolean;
  area: IArea
  store : IStore
  minOrderValue: number | null;
}

export interface ChangeStatusVoucherData {
  voucherId: number;
  status: VoucherStatusEnum;
}

export interface ChangeStatusVoucherResponse{
  success: boolean;
  message: string;
  isServerError?: boolean;
}
export interface CreateVoucherResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}
