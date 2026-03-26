'use server';

import { cookies } from 'next/headers';
import { revalidateTag } from 'next/cache';
import qs from 'qs';

import {
  type CreateNotificationFormData,
  type NotificationSearchParams,
  type UpdateNotificationData,
} from '@/schemas/notification.schema';
import {
  type CreateNotificationResponse,
  type Notification,
  type RemoveNotificationResponse,
  type UpdateNotificationResponse,
} from '@/types/notification.type';
import { type IPaginationRes } from '@/types/global.type';
import { ApiResponse } from '@/types/api-response';
import { api } from '@/lib/api';

type UpdateNotificationPayload = UpdateNotificationData & {
  notificationId: number;
};

async function getAccessToken() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  if (!accessToken) {
    throw new Error('No access token found');
  }

  return accessToken;
}

export async function getNotificationsWithPagination(
  params: NotificationSearchParams,
): Promise<IPaginationRes<Notification>> {
  return await api.getWithParams<IPaginationRes<Notification>>('/api/notifications', params, {
    next: {
      tags: ['notifications'],
    },
  });
}

export async function createNotificationAction(
  payload: CreateNotificationFormData,
): Promise<CreateNotificationResponse> {
  const accessToken = await getAccessToken();
  const formData = new FormData();
  formData.append('title', payload.title);
  formData.append('body', payload.body);
  formData.append('areaId', payload.areaId.toString());
  formData.append('image', payload.image);

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/notifications`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: formData,
  });

  if (!response.ok) {
    return {
      success: false,
      message: 'Tạo thông báo thất bại',
      isServerError: true,
    };
  }

  revalidateTag('notifications', { expire: 0 });

  return {
    success: true,
    message: 'Tạo thông báo thành công',
  };
}

export async function updateNotificationAction(
  payload: UpdateNotificationPayload,
): Promise<UpdateNotificationResponse> {
  const accessToken = await getAccessToken();
  const formData = new FormData();
  formData.append('title', payload.title);
  formData.append('body', payload.body);
  formData.append('areaId', payload.areaId.toString());

  if (payload.image instanceof File) {
    formData.append('image', payload.image);
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/notifications/update/${payload.notificationId}`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    },
  );

  if (!response.ok) {
    return {
      success: false,
      message: 'Cập nhật thông báo thất bại',
      isServerError: true,
    };
  }

  revalidateTag('notifications', { expire: 0 });

  return {
    success: true,
    message: 'Cập nhật thông báo thành công',
  };
}

export async function deleteNotificationById(
  notificationId: number,
): Promise<ApiResponse<void>> {
  try {
    await api.delete(`/api/notifications/delete/${notificationId}`);
    revalidateTag('notifications', { expire: 0 });
    return {
      status: true,
      message: 'Xoá thông báo thành công',
    };
  } catch {
    return {
      status: false,
      message: 'Xoá thông báo thất bại',
    };
  }
}

