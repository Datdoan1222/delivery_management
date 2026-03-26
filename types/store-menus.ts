import { IBaseEntity } from '@/types/global.type';
import { Product } from '@/types/product';

export interface StoreMenu extends IBaseEntity {
  name: string;
  storeId: number;
  index: number;
  deletedAt?: string | null;
  products?: Product[];
}
