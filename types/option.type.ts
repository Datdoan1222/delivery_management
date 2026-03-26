import { IBaseEntity } from '@/types/global.type';

export interface Option extends IBaseEntity {
  name: string;
  price: number;
}
