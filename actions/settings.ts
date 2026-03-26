'use server';
import { api } from '@/lib/api';
import { ApiResponse } from '@/types/api-response';
import qs from 'qs';

export async function resetStoreServiceFeeAction(areaId: number): Promise<ApiResponse<void>> {
  console.log('resetting store service fee', areaId);
  try {
    const queryString = qs.stringify({
      areaId,
    });
    await api.patch(`/api/settings/store-service-fee/reset?${queryString}`);
    return {
      status: true,
      message: 'Phí bán hàng đã được đặt lại',
    };
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return {
      status: false,
      message: 'Không thể đặt lại phí bán hàng',
    };
  }
}
