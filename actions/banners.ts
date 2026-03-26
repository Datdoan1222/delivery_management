'use server';

import { api } from '@/lib/api';
import { BannerSearchParams, BannerUpdateData, CreateBannerData } from '@/schemas/banner.schema';
import { ApiResponse } from '@/types/api-response';
import { IBanner } from '@/types/banner.type';
import { IPaginationRes } from '@/types/global.type';
import { revalidateTag } from 'next/cache';

export async function getBannersWithPagination(
  params: BannerSearchParams,
): Promise<IPaginationRes<IBanner>> {
  return await api.getWithParams<IPaginationRes<IBanner>>('/api/banners/list', params, {
    next: {
      tags: ['banners'],
    },
  });
}

const buildCreateFormData = (payload: CreateBannerData) => {
  const formData = new FormData();
  formData.append('title', payload.title);
  formData.append('type', payload.type);
  formData.append('image', payload.image);
  formData.append('areaId', payload.areaId.toString());
  if (payload.link_store) {
    formData.append('link_store', payload.link_store);
  }
  return formData;
};

export async function createBanner(payload: CreateBannerData): Promise<ApiResponse<void>> {
  try {
    const formData: FormData = buildCreateFormData(payload);
    await api.post('/api/banners', formData);
    revalidateTag('banners', { expire: 0 });
    return {
      status: true,
      message: 'Tạo banner thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Tạo banner thất bại',
    };
  }
}

export async function deleteBannerById(bannerId: number): Promise<ApiResponse<void>> {
  try {
    await api.delete(`/api/banners/${bannerId}`);
    revalidateTag('banners', { expire: 0 });
    return {
      status: true,
      message: 'Xoá banner thành công',
    };
  } catch {
    return {
      status: false,
      message: 'Xoá banner thất bại',
    };
  }
}

const buildUpdateFormData = (payload: BannerUpdateData) => {
  const formData = new FormData();
  formData.append('title', payload.title);
  formData.append('type', payload.type);
  if (payload.link_store !== '') {
    formData.append('link_store', payload.link_store);
  }
  if (typeof payload.image !== 'string') {
    formData.append('image', payload.image);
  }
  return formData;
};

export async function updateBannerById(payload: BannerUpdateData): Promise<ApiResponse<void>> {
  try {
    const formData = buildUpdateFormData(payload);
    await api.patch(`/api/banners/${payload.bannerId}`, formData);
    revalidateTag('bannersbanners', { expire: 0 });
    return {
      status: true,
      message: 'Cập nhật banner thành công',
    };
  } catch {
    return {
      status: false,
      message: 'Cập nhật banner thất bại',
    };
  }
}
