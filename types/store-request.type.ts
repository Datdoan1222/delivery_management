import { IBaseEntity } from '@/types/global.type';
import { StoreRequestStatusEnum } from '@/types/store-request-status.enum';
import { IUser } from '@/types/user';

export interface StoreRequest extends IBaseEntity {
  user: IUser;
  status: StoreRequestStatusEnum;
}


export interface AcceptStoreRequestResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}