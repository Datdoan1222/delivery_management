'use server';
import { api } from '@/lib/api';
import { OrderSearchParams } from '@/schemas/order.schema';
import { ApiResponse } from '@/types/api-response';
import { IPaginationOrderRes } from '@/types/global.type';
import { IOrder, UpdateOrderStatusData } from '@/types/order';
import { revalidateTag } from 'next/cache';

export async function getOrdersWithPagination(
  params?: OrderSearchParams,
): Promise<IPaginationOrderRes<IOrder>> {
  return await api.getWithParams<IPaginationOrderRes<IOrder>>('/api/orders', params, {
    next: {
      tags: ['orders'],
    },
  });
}

export async function updateOrderStatus({
  status,
  orderId,
}: UpdateOrderStatusData): Promise<ApiResponse<void>> {
  try {
    await api.patch(`/api/orders/status?orderId=${orderId}`, {
      status,
    });
    revalidateTag('orders', { expire: 0 });
    return {
      status: true,
      message: 'Cập nhật trạng thái đơn hàng thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật trạng thái đơn hàng thất bại, vui lòng thử lại sau',
    };
  }
}

export async function cloneNewOrder(orderId: number): Promise<ApiResponse<void>> {
  try {
    await api.patch(`/api/orders/clone?orderId=${orderId}`);
    revalidateTag('orders', { expire: 0 });
    return {
      status: true,
      message: 'Tạo đơn hàng thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Tạo đơn hàng thất bại, vui lòng thử lại sau',
    };
  }
}
