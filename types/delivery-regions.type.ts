import { IBaseEntity } from '@/types/global.type';
import { IArea } from '@/types/area';

export interface DeliveryRegion extends IBaseEntity {
  name: string;
  price: number;
  areaId: number;
  area : IArea
}

export interface UpdateDeliveryRegionResponse{
  success: boolean;
  message: string;
  isServerError?: boolean;
}
export interface CreateDeliveryRegionResponse{
  success: boolean;
  message: string;
  isServerError?: boolean;
}

export interface DeleteDeliveryRegionResponse{
  success: boolean;
  message: string;
  isServerError?: boolean;
}


