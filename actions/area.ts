'use server';

import { api } from '@/lib/api';
import { ApiError } from '@/lib/code-utils';
import { UpdateManagerData } from '@/schemas/manager.schema';
import { IArea, UpdateAreaResponse } from '@/types/area';
import { UpdateManagerResponse } from '@/types/manager.type';
import { cookies } from 'next/headers';

interface GetAreasParams {
  q?: string;
}

/**
 *  Lấy danh sách tất cả khu vực
 * @returns Area[]
 */
export async function getAreas(params?: GetAreasParams): Promise<IArea[]> {
  return await api.getWithParams<IArea[]>(
    '/api/areas',
    params as Record<string, string | undefined>,
  );
}

export async function getAreaById(areaId: number): Promise<IArea> {
  return await api.get<IArea>(`/api/areas/${areaId}`);
}

export async function updateLocationArea({
  areaId,
  location,
}: {
  areaId: number;
  location: string;
}): Promise<UpdateAreaResponse> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required to update area location');
  }
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/areas/${areaId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ location }),
  });
  if (!response.ok) {
    return {
      success: false,
      message: 'Cập nhật vị trí khu vực thất bại',
      isServerError: true,
    };
  }
  return {
    success: true,
    message: 'Cập nhật vị trí khu vực thành công',
  };
}

export async function updateManagerAction(
  rawData: UpdateManagerData,
): Promise<UpdateManagerResponse> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required for authentication');
  }
  const { managerId, ...data } = rawData;
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/managers/${managerId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const errorData = (await response.json()) as ApiError;

    switch (errorData.errorCode) {
      case 'U001': {
        return {
          isServerError: true,
          success: false,
          message: 'Tên đăng nhập đã tồn tại',
        };
      }
      case 'U002': {
        return {
          isServerError: true,
          success: false,
          message: 'Số điện thoại đã tồn tại',
        };
      }
      default:
        return {
          isServerError: true,
          success: false,
          message: 'Cập nhật thông tin quản lý thất bại',
        };
    }
  }

  return {
    success: true,
    message: 'Cập nhật thông tin quản lý thành công',
  };
}
