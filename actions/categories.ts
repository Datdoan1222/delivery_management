'use server';

import { api } from '@/lib/api';
import { Category } from '@/types/category';
import { StoreMenu } from '@/types/store-menus';

export async function getCategories() {
  return api.get<Category[]>('/api/categories');
}

export async function getStoreMenusSimple(storeId: number) {
  return api.getWithParams<StoreMenu[]>('/api/store-menus/simple', { storeId });
}
