'use server';
import { api } from '@/lib/api';
import {
  AnalyticDriverParams,
  AnalyticStoreParams,
  AnalyticTotalParams,
} from '@/schemas/analytic.schema';
import {
  AnalysisDeliver,
  AnalysisStore,
  AnalysisTotal,
  ExportExcelResponse,
} from '@/types/analytic.type';
import { cookies } from 'next/headers';
import qs from 'qs';

export async function fetchExportExcels(
  url: string,
  params?: AnalyticTotalParams,
): Promise<ExportExcelResponse> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('No access token found');
  }
  const queryString = qs.stringify(params, { addQueryPrefix: true });
  const response = await fetch(process.env.NEXT_PUBLIC_API_URL + url + queryString, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    console.error('Error response:', response.status, response.statusText);
    return {
      success: false,
      data: new Blob(),
      isServerError: true,
      message: 'Lỗi khi xuất file excel',
    };
  }
  const blob = await response.blob();
  return {
    success: true,
    data: blob,
    message: 'Xuất file excel thành công',
    isServerError: false,
  };
}

export async function getTotalAnalytics(params: AnalyticTotalParams): Promise<AnalysisTotal> {
  console.log('params', params);
  return api.getWithParams<AnalysisTotal>('/api/analytics/admin', params);
}

export async function getStoreAnalytic(params?: AnalyticStoreParams): Promise<AnalysisStore> {
  return api.getWithParams<AnalysisStore>('/api/analytics/store', params);
}

const buildDriverAnalyticParams = (params: AnalyticDriverParams) => {
  return {
    ...params,
    deliverId: params.driverId,
  };
};
export async function getDriverAnalytic(params: AnalyticDriverParams): Promise<AnalysisDeliver> {
  const driverAnalyticParams = buildDriverAnalyticParams(params);
  return api.getWithParams<AnalysisDeliver>('/api/analytics/deliver', driverAnalyticParams);
}
