import { IBaseEntity } from '@/types/global.type';
import { IArea } from '@/types/area';

export interface Notification extends IBaseEntity {
  title: string;
  body: string;
  image: string;
  areaId: number;
  area?: IArea;
}
export interface CreateNotificationResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}

export interface UpdateNotificationResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}



export interface RemoveNotificationResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}
