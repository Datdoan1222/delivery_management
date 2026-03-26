'use server';

import { api } from '@/lib/api';
import {
  CreateDeliveryRegionData,
  DeliveryRegionsSearchParams,
  UpdateDeliveryRegionData,
} from '@/schemas/delivery-regions.schema';
import { ApiResponse } from '@/types/api-response';
import { DeliveryRegion } from '@/types/delivery-regions.type';
import { IPaginationRes } from '@/types/global.type';
import { revalidatePath } from 'next/cache';

export async function createDeliveryRegion(
  rawData: CreateDeliveryRegionData,
): Promise<ApiResponse<void>> {
  try {
    await api.post('/api/delivery-regions', rawData);
    revalidatePath('/delivery-regions');
    return {
      status: true,
      message: 'Tạo vùng giao hàng thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Tạo vùng giao hàng thất bại',
    };
  }
}

export async function deleteDeliveryRegionById(
  deliveryRegionId: number,
): Promise<ApiResponse<void>> {
  try {
    await api.delete(`/api/delivery-regions/${deliveryRegionId}`);
    return {
      status: true,
      message: 'Xoá vùng giao hàng thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Xoá vùng giao hàng thất bại',
    };
  }
}

export async function updateDeliveryRegion(
  rawData: UpdateDeliveryRegionData,
): Promise<ApiResponse<void>> {
  try {
    await api.put(`/api/delivery-regions/${rawData.deliveryRegionId}`, rawData);
    revalidatePath('/delivery-regions');
    return {
      status: true,
      message: 'Cập nhật vùng giao hàng thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật vùng giao hàng thất bại',
    };
  }
}

export async function getDeliveryRegionById(deliveryRegionId: number): Promise<DeliveryRegion> {
  return api.get<DeliveryRegion>(`/api/delivery-regions/${deliveryRegionId}`);
}

export async function getDeliveryRegionsWithPagination(params: DeliveryRegionsSearchParams) {
  return await api.getWithParams<IPaginationRes<DeliveryRegion>>('/api/delivery-regions', params);
}
