'use server';

import { ApiError, api } from '@/lib/api';
import {
  ConvertUserToStoreFunctionData,
  CreateUserData,
  DepositCoinUserData,
  UserSearchParams,
} from '@/schemas/user.schema';
import { ApiResponse } from '@/types/api-response';
import { IPaginationRes } from '@/types/global.type';
import { IUser } from '@/types/user';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function getUsersWithPagination(params?: UserSearchParams) {
  return await api.getWithParams<IPaginationRes<IUser>>('/api/users', params, {
    next: {
      tags: ['users'],
    },
  });
}

export async function createUser(payload: CreateUserData): Promise<ApiResponse<void>> {
  try {
    await api.post('/api/users', payload);
    revalidatePath('/users');
    return {
      status: true,
      message: 'Tạo người dùng thành công',
    };
  } catch (error) {
    if (error instanceof ApiError) {
      switch (error.errorCode) {
        case 'U002':
          return {
            status: false,
            message: 'Người dùng đã tồn tại',
          };
      }
    }
    return {
      status: false,
      message: 'Tạo mới người dùng thất bại',
    };
  }
}

export async function changeUserStatusAction({
  userId,
  isLocked,
}: {
  userId: number;
  isLocked: boolean;
}) {
  try {
    await api.patch(`/api/users/locked`, { userId, isLocked });
    return {
      status: true,
      message: 'Cập nhật trạng thái người dùng thành công',
    };
  } catch (error) {
    if (error instanceof ApiError) {
      switch (error.errorCode) {
        case 'U002':
          return {
            status: false,
            message: 'Người dùng đã tồn tại',
          };
      }
    }
    return {
      status: false,
      message: 'Cập nhật trạng thái người dùng thất bại',
    };
  }
}

export async function convertUserToStoreFunctionAction(
  rawData: ConvertUserToStoreFunctionData,
): Promise<ApiResponse<void>> {
  try {
    await api.post(`/api/users/convert-function`, rawData);
    revalidateTag('users', { expire: 0 });
    return {
      status: true,
      message: 'Chuyển đổi thành công',
    };
  } catch (error) {
    if (error instanceof ApiError) {
      switch (error.errorCode) {
        case 'SR002':
          return {
            status: false,
            message: 'Tài khoản đã gửi yêu cầu tạo cửa hàng trước đó',
          };
      }
    }
    return {
      status: false,
      message: 'Chuyển đổi thất bại',
    };
  }
}
//  nạp xu cho người dùng
export async function depositCoinUserAction(
  payload: DepositCoinUserData,
): Promise<ApiResponse<void>> {
  try {
    await api.patch(`/api/users/add-coin`, payload);
    revalidateTag('users', { expire: 0 });
    return {
      status: true,
      message: 'Thêm xu cho người dùng thành công',
    };
  } catch (error) {
    if (error instanceof ApiError) {
      switch (error.errorCode) {
        case 'U002':
          return {
            status: false,
            message: 'Người dùng đã tồn tại',
          };
      }
    }
    return {
      status: false,
      message: 'Thêm xu cho người dùng thất bại',
    };
  }
}
