'use server';

import { api } from '@/lib/api';
import { AnalyticStoreParams } from '@/schemas/analytic.schema';
import { StoreSearchParams, UpdateStoreData } from '@/schemas/store.schema';
import { ApiResponse } from '@/types/api-response';
import { IPaginationRes } from '@/types/global.type';
import { IStore } from '@/types/store.type';
import { revalidateTag } from 'next/cache';

export async function getStoresWithPagination(
  params: StoreSearchParams,
): Promise<IPaginationRes<IStore>> {
  return await api.getWithParams<IPaginationRes<IStore>>('/api/stores/manager', params, {
    next: {
      tags: ['stores'],
    },
  });
}

export async function changeStoreStatusAction({
  storeId,
  isLocked,
}: {
  storeId: number;
  isLocked: boolean;
}): Promise<ApiResponse<void>> {
  try {
    await api.put(`/api/stores/lock`, {
      storeId,
      isLocked,
    });
    return {
      status: true,
      message: 'Cập nhật trạng thái cửa hàng thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật trạng thái cửa hàng thất bại',
    };
  }
}

export async function updateStoreBasicInfo(
  storeId: number,
  data: Omit<UpdateStoreData, 'storeId' | 'avatar' | 'background'>,
): Promise<ApiResponse<void>> {
  try {
    await api.patch(`/api/stores/update/${storeId}`, data);
    return {
      status: true,
      message: 'Cập nhật thông tin cửa hàng thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật thông tin cửa hàng thất bại',
    };
  }
}

export async function uploadStoreImages(
  storeId: number,
  avatar?: File | null,
  background?: File | null,
): Promise<ApiResponse<void>> {
  try {
    // Upload avatar if provided
    if (avatar instanceof File && avatar.size > 0) {
      await uploadAvatarStoreImage(storeId, avatar);
    }

    // Upload background if provided
    if (background instanceof File && background.size > 0) {
      await uploadBackgroundStoreImage(storeId, background);
    }

    return {
      status: true,
      message: 'Cập nhật hình ảnh cửa hàng thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật hình ảnh cửa hàng thất bại',
    };
  }
}

export async function updateInfoStore(payload: UpdateStoreData): Promise<ApiResponse<void>> {
  const { storeId, background, avatar, ...data } = payload;

  // Update basic info first
  const basicInfoResult = await updateStoreBasicInfo(storeId, data);
  if (!basicInfoResult.status) {
    return basicInfoResult;
  }

  // Upload images if provided (only File types, skip string URLs)
  const avatarFile = avatar instanceof File ? avatar : null;
  const backgroundFile = background instanceof File ? background : null;

  if ((avatarFile && avatarFile.size > 0) || (backgroundFile && backgroundFile.size > 0)) {
    const imagesResult = await uploadStoreImages(storeId, avatarFile, backgroundFile);
    if (!imagesResult.status) {
      return imagesResult;
    }
  }

  // Revalidate cache tags and paths
  revalidateTag('store_detail', { expire: 0 });
  revalidateTag('stores', { expire: 0 });

  return {
    status: true,
    message: 'Cập nhật thông tin cửa hàng thành công',
  };
}

export async function uploadAvatarStoreImage(
  storeId: number,
  image: File,
): Promise<ApiResponse<void>> {
  try {
    const formData = new FormData();
    formData.append('avatar', image);
    await api.patch(`/api/stores/avatar/${storeId}`, formData);
    return {
      status: true,
      message: 'Cập nhật hình ảnh cửa hàng thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật hình ảnh cửa hàng thất bại',
    };
  }
}

export async function uploadBackgroundStoreImage(
  storeId: number,
  image: File,
): Promise<ApiResponse<void>> {
  try {
    const formData = new FormData();
    formData.append('background', image);
    await api.patch(`/api/stores/background/${storeId}`, formData);
    return {
      status: true,
      message: 'Cập nhật hình ảnh cửa hàng thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật hình ảnh cửa hàng thất bại',
    };
  }
}

export async function getStoreDetailById(storeId: number): Promise<IStore> {
  return await api.get<IStore>(`/api/stores/detail/${storeId}`, {
    next: {
      tags: ['store_detail'],
    },
  });
}

export async function getSelectStores(params: AnalyticStoreParams) {
  return await api.getWithParams<IStore[]>('/api/stores/manager/list', params);
}
