import { IBaseEntity } from '@/types/global.type';
import { IUser } from '@/types/user';
import { IArea } from '@/types/area';
import { StoreMenu } from '@/types/store-menus';

export interface IStore extends IBaseEntity {
  address: string;
  avatar: string;
  description: string;
  storeServiceFee?: number;
  isLocked: boolean;
  status: boolean;
  background: string;
  location: string;
  name: string;
  openTime: string;
  closeTime: string;
  openSecondTime: string,
  closeSecondTime: string
  user: IUser;
  area: IArea;
  storeMenus?: StoreMenu[];
}



