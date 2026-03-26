'use server';

import { api } from '@/lib/api';
import type { ApiResponse } from '@/types/api-response';
import type { StoreMenu } from '@/types/store-menus';

interface StoreMenuCreateItem {
  action: 'create';
  name: string;
}

interface StoreMenuUpdateItem {
  action: 'update';
  id: number;
  name: string;
}

interface StoreMenuDeleteItem {
  action: 'delete';
  id: number;
}

interface StoreMenuSortItem {
  action: 'sort';
  id: number;
  index: number;
}

export type StoreMenuBatchItem =
  | StoreMenuCreateItem
  | StoreMenuUpdateItem
  | StoreMenuDeleteItem
  | StoreMenuSortItem;

export async function getStoreMenus(storeId: number): Promise<StoreMenu[]> {
  return api.getWithParams<StoreMenu[]>(`/api/store-menus`, { storeId });
}

export async function batchUpdateStoreMenus(
  storeId: number,
  items: StoreMenuBatchItem[],
): Promise<ApiResponse<StoreMenu[]>> {
  try {
    const storeMenus = await api.post<StoreMenu[]>(`/api/store-menus/batch?storeId=${storeId}`, {
      items,
    });
    return {
      status: true,
      message: 'Cập nhật danh mục thành công',
      data: storeMenus,
    };
  } catch (error) {
    console.error('Failed to batch update store menus', error);
    return {
      status: false,
      message: 'Cập nhật danh mục thất bại',
    };
  }
}
