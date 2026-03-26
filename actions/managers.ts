'use server';
import { api } from '@/lib/api';
import { ApiError } from '@/lib/code-utils';
import {
  CreateManagerData,
  ManagerSearchParams,
  ReqPointManagerData,
  TransactionPointAreaData,
} from '@/schemas/manager.schema';
import { ApiResponse } from '@/types/api-response';
import { UpdateInfoDriverResponse } from '@/types/driver.type';
import { IPaginationRes } from '@/types/global.type';
import { CreateManagerResponse, IManager, TransactionTypeEnum } from '@/types/manager.type';
import { revalidateTag } from 'next/cache';
import { cookies } from 'next/headers';

export async function getManagersWithPagination(
  params?: ManagerSearchParams,
): Promise<IPaginationRes<IManager>> {
  return api.getWithParams('/api/managers', params, {
    next: {
      tags: ['managers'],
    },
  });
}

// api vừa nạp/rút điểm cho khu vực
export async function transactionPointAreas(
  rawData: TransactionPointAreaData,
): Promise<ApiResponse<void>> {
  switch (rawData.type) {
    case TransactionTypeEnum.DEPOSIT: {
      console.log('depositPointAreas', rawData);
      return await depositPointAreas(rawData.point, rawData.managerId);
    }
    case TransactionTypeEnum.WITHDRAW: {
      return await withdrawPointAreas(rawData.point, rawData.managerId);
    }
  }
}

async function depositPointAreas(point: number, managerId: number): Promise<ApiResponse<void>> {
  try {
    await api.post('/api/transactions/add-point-for-area', {
      managerId: managerId,
      point,
      type: TransactionTypeEnum.DEPOSIT,
    });
    revalidateTag('managers', { expire: 0 });
    return {
      status: true,
      message: 'Nạp điểm thành công',
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        status: false,
        message: error.message,
      };
    }
    return {
      status: false,
      message: 'Đã xảy ra lỗi',
    };
  }
}

async function withdrawPointAreas(point: number, managerId: number): Promise<ApiResponse<void>> {
  try {
    await api.post('/api/transactions/add-point-for-area', {
      managerId: managerId,
      point,
      type: TransactionTypeEnum.WITHDRAW,
    });
    revalidateTag('managers', { expire: 0 });
    return {
      status: true,
      message: 'Rút điểm thành công',
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        status: false,
        message: error.message,
      };
    }
    return {
      status: false,
      message: 'Đã xảy ra lỗi',
    };
  }
}

export async function createAreaAction(rawData: CreateManagerData): Promise<CreateManagerResponse> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required');
  }
  const response = await fetch(process.env.NEXT_PUBLIC_API_URL + '/api/managers/create-manager', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(rawData),
  });
  if (!response.ok) {
    const errorData = (await response.json()) as ApiError;
    switch (errorData.errorCode) {
      case 'M002': {
        return {
          isServerError: true,
          success: false,
          message: 'Tên đăng nhập đã tồn tại',
        };
      }
      case 'AR002': {
        return {
          isServerError: true,
          success: false,
          message: 'Khu vực đã tồn tại',
        };
      }
      default:
        return {
          isServerError: true,
          success: false,
          message: 'Thêm quản lý thất bại',
        };
    }
  }

  return {
    success: true,
    message: 'Thêm quản lý thành công',
  };
}

export async function ReqWithdrawPointManager(
  payload: ReqPointManagerData,
): Promise<UpdateInfoDriverResponse> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required');
  }

  const response = await fetch(process.env.NEXT_PUBLIC_API_URL + '/api/transactions/create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const errorData = (await response.json()) as ApiError;
    switch (errorData.errorCode) {
      case 'TR002': {
        return {
          isServerError: true,
          success: false,
          message: 'Gửi yêu cầu thất bại',
        };
      }
      default:
        return {
          isServerError: true,
          success: false,
          message: 'Gửi yêu cầu thất bại',
        };
    }
  }

  return {
    success: true,
    message: 'Gửi yêu cầu thành công',
  };
}
