'use server';

import { ApiError, api } from '@/lib/api';
import { CreateVoucherData, VoucherSearchParams } from '@/schemas/voucher.schema';
import { ApiResponse } from '@/types/api-response';
import { IPaginationRes } from '@/types/global.type';
import { ChangeStatusVoucherData, Voucher } from '@/types/voucher.type';
import { revalidateTag } from 'next/cache';

export async function getVouchersWithPagination(
  params: VoucherSearchParams,
): Promise<IPaginationRes<Voucher>> {
  return await api.getWithParams<IPaginationRes<Voucher>>('/api/vouchers', params, {
    next: {
      tags: ['vouchers'],
    },
  });
}

export async function changeStatusVoucher({
  voucherId,
  status,
}: ChangeStatusVoucherData): Promise<ApiResponse<void>> {
  try {
    await api.patch(`/api/vouchers/update/${voucherId}`, {
      status,
    });
    revalidateTag('vouchers', { expire: 0 });
    revalidateTag('voucher_detail', { expire: 0 });
    return {
      status: true,
      message: 'Cập nhật trạng thái voucher thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật trạng thái voucher thất bại',
    };
  }
}

export async function getVoucherById(voucherId: number): Promise<Voucher> {
  return await api.get<Voucher>(`/api/vouchers/detail/${voucherId}`, {
    next: {
      tags: ['voucher_detail'],
    },
  });
}

export async function createVoucherAction(payload: CreateVoucherData): Promise<ApiResponse<void>> {
  try {
    await api.post('/api/vouchers/create', payload);
    revalidateTag('vouchers', { expire: 0 });
    revalidateTag('voucher_detail', { expire: 0 });
    return {
      status: true,
      message: 'Tạo voucher thành công',
    };
  } catch (error) {
    if (error instanceof ApiError) {
      switch (error.errorCode) {
        case 'V002': {
          return {
            status: false,
            message: 'Mã voucher đã tồn tại',
          };
        }
        default: {
          return {
            status: false,
            message: 'Tạo voucher thất bại',
          };
        }
      }
    }
    return {
      status: false,
      message: 'Tạo voucher thất bại',
    };
  }
}

export async function deleteVoucherAction(voucherId: number): Promise<ApiResponse<void>> {
  try {
    await api.delete(`/api/vouchers/${voucherId}`);
    revalidateTag('vouchers', { expire: 0 });
    revalidateTag('voucher_detail', { expire: 0 });

    return {
      status: true,
      message: 'Xoá voucher thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Xoá voucher thất bại',
    };
  }
}
