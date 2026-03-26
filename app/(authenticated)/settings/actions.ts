'use server';
import { api } from '@/lib/api';
import {
  UpdateDistanceData,
  UpdateSellingFeeData,
  UpdateServiceFeeData,
  UpdateSettingData,
  UpdateShipperChargeData,
  UpdateSurchargeReqPayload,
} from '@/schemas/setting.schema';
import { ApiResponse } from '@/types/api-response';
import { IServiceFee, ISetting, SurchargeTypeEnum } from '@/types/setting';
import { revalidateTag } from 'next/cache';
import { cookies } from 'next/headers';

export async function importProductExcel(formData: FormData) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/excel/import-product`, {
    method: 'POST',
    body: formData,
  });
  if (!response.ok) {
    throw new Error('Failed to import product Excel');
  }
  return response.json();
}

export async function getSettingGlobal() {
  return api.get<ISetting>('/api/settings/shop-distance', {
    next: {
      tags: ['setting-global'],
    },
  });
}

export async function updateSettingGlobal(
  payload: UpdateSettingData,
): Promise<ApiResponse<ISetting>> {
  try {
    const data = await api.patch<ISetting>('/api/settings/shop-distance', payload);
    revalidateTag('setting-global', { expire: 0 });
    return {
      status: true,
      message: 'Cập nhật cấu hình thành công',
      data,
    };
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật cấu hình không thành công',
    };
  }
}

export async function getSettingByAreaId(areaId?: number): Promise<ISetting> {
  const params = areaId ? { areaId } : undefined;
  return await api.getWithParams<ISetting>('/api/settings/env', params, {
    next: {
      tags: ['settings', `settings-${areaId}`],
    },
  });
}

export async function updateSettingConfig(payload: UpdateSettingData) {
  try {
    const data = await api.patch<ISetting>('/api/settings/env', payload);
    revalidateTag('settings', { expire: 0 });
    return {
      status: true,
      message: 'Cập nhật cấu hình thành công',
      data,
    };
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật cấu hình không thành công',
    };
  }
}

export async function updateSellingFeeAction(payload: UpdateSellingFeeData) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required for authentication');
  }
  const { type, ...rest } = payload;
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/type/${type}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(rest),
  });
  if (!response.ok) {
    return {
      success: false,
      message: 'Cập nhật phí bán hàng không thành công',
      isServerError: true,
    };
  }

  return {
    success: true,
    message: 'Cập nhật phí bán hàng thành công',
  };
}
interface ActionResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}

export async function resetStoreSellingFeeAction(areaId: number): Promise<ActionResponse> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required for authentication');
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/settings/area/${areaId}/reset-store-service-fee`,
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
      message: 'Không thể đặt lại phí bán hàng của cửa hàng về cấu hình chung',
      isServerError: true,
    };
  }

  return {
    success: true,
    message: 'Đã đặt lại phí bán hàng của cửa hàng về cấu hình chung',
  };
}

interface GetServiceParams {
  settingId: number;
  type: string;
}

export async function getServiceFee({ settingId, type }: GetServiceParams) {
  return api.get<IServiceFee>(`/api/settings/type/${type}/${settingId}`, {
    next: {
      tags: [`service-fee`],
    },
  });
}

export async function updateShipperChargeAction(payload: UpdateShipperChargeData) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required for this action');
  }
  const { type, ...rest } = payload;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/type/${type}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(rest),
  });
  if (!res.ok) {
    return {
      success: false,
      message: 'Cập nhật phí dịch vụ không thành công',
      isServerError: true,
    };
  }

  return {
    success: true,
    message: 'Cập nhật phí dịch vụ thành công',
  };
}

export async function updateDistanceRate({
  rates,
}: UpdateDistanceData): Promise<ApiResponse<void>> {
  try {
    await api.patch('/api/settings/distance', { items: rates });
    revalidateTag('service-fee', { expire: 0 });
    return {
      status: true,
      message: 'Cập nhật khoảng cách thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật khoảng cách không thành công',
    };
  }
}

export async function updateSettingServiceFee(
  rawData: UpdateServiceFeeData,
): Promise<ApiResponse<void>> {
  try {
    const { type, ...data } = rawData;
    await api.patch(`/api/settings/type/${type}`, data);
    revalidateTag('service-fee', { expire: 0 });
    return {
      status: true,
      message: 'Cập nhật phí dịch vụ thành công',
    };
  } catch (error) {
    return {
      status: false,
      message: 'Cập nhật phí dịch vụ không thành công',
    };
  }
}

export async function updateSurchargeFeeAction(payload: UpdateSurchargeReqPayload) {
  let surcharge = {};
  switch (payload.type) {
    case SurchargeTypeEnum.NIGHT:
      surcharge = {
        id: payload.id,
        nightFee: payload.value,
        startNightTime: payload.startNightTime,
        endNightTime: payload.endNightTime,
      };
      break;
    case SurchargeTypeEnum.RAIN:
      surcharge = {
        id: payload.id,
        rainFee: payload.value,
      };
      break;
    default:
      break;
  }

  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required for this action');
  }
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/env`, {
    method: 'PATCH',
    body: JSON.stringify(surcharge),
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
  });
  if (!response.ok) {
    return {
      success: false,
      message: 'Cập nhật phụ phí không thành công',
      isServerError: true,
    };
  }
  return {
    success: true,
    message: 'Cập nhật phụ phí thành công',
  };
}
