import { IBaseEntity } from '@/types/global.type';

export interface CategoryItem extends IBaseEntity {
  name: string;
  code: string;
}

export interface Category extends IBaseEntity {
  name: string;
  code: string;
  categoryItems: CategoryItem[];
}

