'use server';
import { api } from '@/lib/api';
import { StoreRequestsSearchParams } from '@/schemas/store-request.schema';
import { IPaginationRes } from '@/types/global.type';
import { AcceptStoreRequestResponse, StoreRequest } from '@/types/store-request.type';
import { cookies } from 'next/headers';
import qs from 'qs';

export async function getStoreRequestsCount() {
  // time out after 10 seconds
  return await api.get<number>('/api/store-requests/count', {
    next: {
      tags: ['store-requests-count'],
    },
  });
}

export async function fetchStoreRequests(params: StoreRequestsSearchParams) {
  const cookieStorage = await cookies();
  const accessToken = cookieStorage.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is missing');
  }
  const queryParams = qs.stringify(params, {
    skipNulls: true,
  });
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/store-requests?${queryParams}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );
  if (!response.ok) {
    throw new Error('Failed to fetch store requests');
  }
  return (await response.json()) as Promise<IPaginationRes<StoreRequest>>;
}

export async function acceptStoreRequest(
  storeRequestId: number,
): Promise<AcceptStoreRequestResponse> {
  const cookieStorage = await cookies();
  const accessToken = cookieStorage.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is missing');
  }
  const queryParams = qs.stringify(
    { storeRequestId },
    {
      skipNulls: true,
    },
  );
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/store-requests/accept?${queryParams}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );
  if (!response.ok) {
    return {
      success: false,
      message: 'chấp nhận yêu cầu thất bại',
      isServerError: true,
    };
  }

  return {
    success: true,
    message: 'Chấp nhận yêu cầu thành công',
  };
}

export async function rejectStoreRequest(
  storeRequestId: number,
): Promise<{ success: boolean; message: string; isServerError?: boolean }> {
  const cookieStorage = await cookies();
  const accessToken = cookieStorage.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is missing');
  }
  const queryParams = qs.stringify(
    { storeRequestId },
    {
      skipNulls: true,
    },
  );
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/store-requests/reject?${queryParams}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );
  if (!response.ok) {
    return {
      success: false,
      message: 'Từ chối yêu cầu thất bại',
      isServerError: true,
    };
  }

  return {
    success: true,
    message: 'Từ chối yêu cầu thành công',
  };
}
