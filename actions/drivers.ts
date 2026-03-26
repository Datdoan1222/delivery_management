'use server';

import { api } from '@/lib/api';
import { AnalyticDriverParams } from '@/schemas/analytic.schema';
import {
  ChangeDriverPointData,
  ChangePasswordDriverData,
  CreateDriverData,
  DriverSearchParams,
  UpdateDriverData,
} from '@/schemas/driver.schema';
import { ApiResponse } from '@/types/api-response';
import {
  ChangeDriverStatusData,
  CreateDriverResponse,
  Driver,
  UpdateInfoDriverResponse,
} from '@/types/driver.type';
import { IPaginationRes } from '@/types/global.type';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

export async function getDriversWithPagination(
  params?: DriverSearchParams,
): Promise<IPaginationRes<Driver>> {
  return api.getWithParams<IPaginationRes<Driver>>('/api/delivers', params);
}

export async function changeDriverStatus(
  payload: ChangeDriverStatusData,
): Promise<ApiResponse<void>> {
  try {
    await api.patch(`/api/delivers/update/${payload.driverId}`, {
      status: payload.status,
    });
    revalidatePath('/drivers');
    return {
      status: true,
      message: 'Cập nhật trạng thái thành công',
    };
  } catch (error) {
    console.error('Error changing driver status:', error);
    return {
      status: false,
      message: 'Cập nhật trạng thái thất bại',
    };
  }
}

export async function deleteDriver(driverId: number): Promise<ApiResponse<void>> {
  try {
    await api.delete(`/api/delivers/delete/${driverId}`);
    revalidatePath('/drivers');
    return {
      status: true,
      message: 'Xoá thành công',
    };
  } catch (error) {
    console.error('Error deleting driver:', error);
    return {
      status: false,
      message: 'Xoá thất bại',
    };
  }
}

async function uploadImage(deliverId: number, image: File) {
  const formData = new FormData();
  formData.append('image', image);

  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required to upload driver avatar');
  }
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/delivers/admin/avatar/${deliverId}`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    },
  );
  if (!response.ok) {
    throw new Error('Failed to upload driver avatar');
  }
  return await response.json();
}

export async function createDriverAction(payload: CreateDriverData): Promise<CreateDriverResponse> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  if (!accessToken) {
    throw new Error('Access token is required to create driver');
  }

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/delivers`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('Error creating driver:', errorData);

    switch (errorData.errorCode) {
      case 'D007':
        return {
          isServerError: true,
          success: false,
          message: 'Tài khoản đã tồn tại',
        };
      default:
        return {
          isServerError: true,
          success: false,
          message: 'Tạo tài xế thất bại',
        };
    }
  }

  const driver = (await response.json()) as Driver;

  // Upload image if exists
  if (payload.image instanceof File && payload.image.size > 0) {
    try {
      await uploadImage(driver.id, payload.image);
    } catch (error) {
      console.error('Error uploading driver image:', error);
      return {
        isServerError: true,
        success: false,
        message: 'Tạo tài xế thành công nhưng không thể tải lên hình ảnh',
      };
    }
  }

  return {
    success: true,
    message: 'Tạo tài xế thành công',
  };
}

export default async function updateDriverAction(
  payload: UpdateDriverData,
): Promise<UpdateInfoDriverResponse> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required to update driver');
  }
  const { deliverId, ...data } = payload;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/delivers/update/${deliverId}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(data),
    },
  );
  if (!response.ok) {
    const errorData = await response.json();
    console.error('Error updating driver:', errorData);
    switch (errorData.errorCode) {
      case 'D007': {
        return {
          isServerError: true,
          success: false,
          message: 'Tài khoản đã tồn tại',
        };
      }
      default: {
        return {
          isServerError: true,
          success: false,
          message: 'Cập nhật tài xế thất bại',
        };
      }
    }
  }
  const driver = (await response.json()) as Driver;
  // Upload image if exists
  if (payload.image instanceof File && payload.image.size > 0) {
    try {
      await uploadImage(driver.id, payload.image as File);
    } catch (error) {
      console.error('Error uploading driver image:', error);
      return {
        isServerError: true,
        success: false,
        message: 'Cập nhật tài xế thành công nhưng không thể tải lên hình ảnh',
      };
    }
  }

  return {
    success: true,
    message: 'Cập nhật tài xế thành công',
  };
}

export async function changePasswordDriver({
  deliverId,
  password,
}: ChangePasswordDriverData): Promise<ApiResponse<void>> {
  try {
    await api.patch(`/api/delivers/update/${deliverId}`, {
      password,
    });
    revalidatePath('/drivers');
    return {
      status: true,
      message: 'Cập nhật mật khẩu thành công',
    };
  } catch (error) {
    console.error('Error changing driver password:', error);
    return {
      status: false,
      message: 'Cập nhật mật khẩu không thành công',
    };
  }
}

const buildSelectDriverParams = (params: AnalyticDriverParams) => {
  return {
    areaId: params.areaId,
    input: params.input,
  };
};

export const getSelectDrivers = async (params: AnalyticDriverParams) => {
  const selectDriverParams = buildSelectDriverParams(params);
  return api.getWithParams<Driver[]>('/api/delivers/list', selectDriverParams);
};

export async function getDriverById(driverId: number) {
  return api.get<Driver>(`/api/delivers/detail/${driverId}`);
}

export async function changeDriverPoint(
  payload: ChangeDriverPointData,
): Promise<ApiResponse<void>> {
  try {
    await api.post('/api/transactions/add-point-for-deliver', {
      ...payload,
      deliverId: payload.driverId,
    });
    return {
      status: true,
      message: 'Cập nhật thành công',
    };
  } catch (error) {
    console.error('Error changing driver points:', error);
    return {
      status: false,
      message: 'Cập nhật thất bại',
    };
  }
}
