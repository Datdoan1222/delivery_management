import { IBaseEntity } from '@/types/global.type';
import { Extra } from './extra.type';
import { Option } from './option.type';

export interface CategoryItem extends IBaseEntity {
  name: string;
  code: string;
}

export interface Product extends IBaseEntity {
  name?: string;
  index?: number;
  price: number;
  image?: string;
  quantity?: number;
  startDate?: Date;
  endDate?: Date;
  description?: string;
  limitedFlashSaleQuantity?: number;
  usedSaleQuantity?: number;
  salePrice?: number;
  canOrderMoreFlashSale?: boolean;
  isLocked?: boolean;
  categoryItemId?: number;
  categoryItem?: CategoryItem;
  deletedAt?: Date;
  storeId: number;
  storeMenuId?: number;
  storeMenuName?: string;
  options: Option[];
  extras: Extra[];
}
