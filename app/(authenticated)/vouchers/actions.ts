'use server';
import { api } from '@/lib/api';
import { CreateVoucherData } from '@/schemas/voucher.schema';
import { ApiResponse } from '@/types/api-response';
import { ChangeStatusVoucherData, CreateVoucherResponse, Voucher } from '@/types/voucher.type';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';



export async function deleteVoucherAction(
  voucherId: number,
): Promise<{ success: boolean; message: string }> {
  const cookieStorage = await cookies();
  const accessToken = cookieStorage.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required to delete voucher');
  }
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/vouchers/${voucherId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
  });
  if (!response.ok) {
    return {
      success: false,
      message: 'Xoá voucher thất bại',
    };
  }
  return {
    success: true,
    message: 'Xoá voucher thành công',
  };
}

export default async function createVoucherAction(
  payload: CreateVoucherData,
): Promise<CreateVoucherResponse> {
  const cookieStorage = await cookies();
  const accessToken = cookieStorage.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required to create voucher');
  }

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/vouchers/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    return {
      success: false,
      message: 'Tạo voucher thất bại',
      isServerError: true,
    };
  }

  return {
    success: true,
    message: 'Tạo voucher thành công',
  };
}
