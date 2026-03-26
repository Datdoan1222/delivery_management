import { IBaseEntity } from '@/types/global.type';

export interface IArea extends IBaseEntity {
  code: string;
  name: string;
  parent: string;
  location: string; // tọa độ dưới dạng chuỗi "lat, lng"
  point: number;
  deletedAt?: string;
}

export interface UpdateAreaResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}
