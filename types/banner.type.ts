import { IArea } from '@/types/area';
import { IBaseEntity } from '@/types/global.type';

export interface IBanner extends IBaseEntity {
  type: string;
  title: string;
  image: string;
  areaId: number;
  link_store?: string;
  area?: IArea;
}
