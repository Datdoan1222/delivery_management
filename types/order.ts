import { Driver } from '@/types/driver.type';
import { Extra } from '@/types/extra.type';
import { IBaseEntity } from '@/types/global.type';
import { Option } from '@/types/option.type';
import { Product } from '@/types/product';
import { IStore } from '@/types/store.type';
import { IUser } from '@/types/user';

export enum OrderTypeEnum {
  DELIVERY = 'DELIVERY',
  TRANSPORTATION = 'TRANSPORTATION',
  FOOD = 'FOOD',
  ANOTHER_SHOP = 'ANOTHER_SHOP',
  BUY_FOR = 'BUY_FOR',
}

export enum OrderStatusEnum {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  DELIVERING = 'DELIVERING',
  DELIVERED = 'DELIVERED',
  CANCELED = 'CANCELED',
}

export interface IOrder extends IBaseEntity {
  type: OrderTypeEnum;
  code: string;
  coinUsed: number;
  status: OrderStatusEnum;
  isRain: boolean;
  isNight: boolean;
  rainFee: number;
  nightFee: number;
  isHoliday: boolean;
  distance: number;
  nameForContact: string;
  phoneForContact: string;
  totalDelivery: number;
  totalProduct: number;
  totalVoucher: number;
  userServiceFee: number;
  storeServiceFee: number;
  total: number;
  incomeDeliver: number;
  payforShop: number;
  addressFrom: string;
  addressTo: string;
  geometryFrom: string;
  geometryTo: string;
  note: string;
  voucherId: number | null;
  store: IStore;
  user: IUser;
  vouchers?: {
    value: number;
  }[]; // Assuming vouchers is an array of objects with a value property
  deliver?: Driver; // Assuming deliver is a User type, adjust if necessary
  reasonDeliverCancelOrder: {
    reason: string;
  }[];
  orderDetails: IOrderDetail[]; // Define this if there is a specific structure for orderDetails
  // deliver?: Deliver;
  createdAt: string;
  updatedAt: string;
  acceptedAt: string | null;
  canceledAt: string | null;
  completedAt: string | null;
}

export interface IOrderDetail extends IBaseEntity {
  quantity: number;
  product: Product;
  total: number;
  // option: Option;
  selectedOptions: ISelectedOption[];
  extras: IOrderExtra[];
}

export interface ISelectedOption extends IBaseEntity {
  optionGroupId: number; // id of the option group
  optionGroupOptionId: number; // id of the option
  optionGroupOption: Option;
}
export interface IOrderExtra {
  quantity: number;
  extra: Extra;
}

export interface UpdateOrderStatusData {
  orderId: number;
  status: OrderStatusEnum;
}
