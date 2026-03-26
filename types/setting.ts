import { IBaseEntity } from '@/types/global.type';
import { OrderTypeEnum } from '@/types/order.enum';

export enum SurchargeTypeEnum {
  RAIN = 'RAIN',
  NIGHT = 'NIGHT',
}

export interface ISetting extends IBaseEntity {
  areaId: number;
  openFullTime: boolean;
  isNight: boolean;
  isRain: boolean;
  hotline: string;
  fanpage: string;
  rainFee: number;
  nightFee: number;
  startNightTime: Date;
  endNightTime: Date;
  numberStores: number;
  numberRadius: number;
  serviceFees: IServiceFee[];
}

export interface IServiceFee extends IBaseEntity {
  type: OrderTypeEnum;
  price: number;
  pricePct: number;
  userServiceFee: number;
  userServiceFeePct: number;
  deliverFee: number;
  deliverFeePct: number;
  distancePct: number;
  distance: IDistance[];
  settingId: number;
}

export interface IDistance extends IBaseEntity {
  minDistance: number;
  maxDistance: number;
  rate: number;
  serviceFeeId: number;
}
