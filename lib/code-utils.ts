import { BannerTypeEnum } from '@/types/banner.enum';
import { OrderStatusEnum, OrderTypeEnum } from '@/types/order.enum';
import { RoleEnum } from '@/lib/enums/role';
import { GenderEnum } from '@/types/gender.enum';
import { VoucherTypeEnum } from '@/types/voucher-type.enum';

export class ApiError extends Error {
  statusCode: number;
  errorCode?: string;
  error?: string;

  constructor({
    message,
    statusCode,
    errorCode,
    error,
  }: {
    message: string;
    statusCode: number;
    errorCode?: string;
    error?: string;
  }) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.error = error;
  }
}

export function getImageUrl(imagePath: string | null): string {
  if (!imagePath) return '';
  return `${process.env.NEXT_PUBLIC_API_URL}/api/images/${encodeURIComponent(imagePath)}`;
}

export function getVoucherTypeLabel(type: VoucherTypeEnum | string): string {
  const labels: Record<VoucherTypeEnum, string> = {
    [VoucherTypeEnum.MANAGEMENT]: 'Khu vực',
    [VoucherTypeEnum.ADMIN]: 'Quản trị viên',
    [VoucherTypeEnum.STORE]: 'Cửa hàng',
  };
  return labels[type as VoucherTypeEnum] ?? 'Không xác định';
}

export const getOrderTypeLabel = (type: OrderTypeEnum | string): string => {
  const labels: Record<OrderTypeEnum | string, string> = {
    [OrderTypeEnum.DELIVERY]: 'Giao hàng',
    [OrderTypeEnum.TRANSPORTATION]: 'Xe ôm',
    [OrderTypeEnum.FOOD]: 'Đồ ăn',
    [OrderTypeEnum.ANOTHER_SHOP]: 'Đơn shop tạo',
    ['all']: 'Tất cả',
  };
  return labels[type as OrderTypeEnum] ?? 'Không xác định';
};

export function getGenderLabel(gender?: GenderEnum | string): string {
  const genderLabels: Record<GenderEnum, string> = {
    [GenderEnum.FEMALE]: 'Nữ',
    [GenderEnum.MALE]: 'Nam',
    [GenderEnum.OTHER]: 'Khác',
  };
  return genderLabels[gender as GenderEnum] ?? '';
}

export const formatNumber = (value?: number | null , compat = false): string => {
  if (value === undefined || value === null) {
    return '';
  }
  return new Intl.NumberFormat('vi-VN', {
    style: 'decimal',
    notation: compat ? 'compact' : 'standard',
    compactDisplay: 'long',
  }).format(value);
};

export function formatVND(amount?: number, compact = false): string {
  if (amount === undefined || amount === null) {
    return '';
  }
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    notation: compact ? 'compact' : 'standard',
    compactDisplay: 'long',
    minimumFractionDigits: 0,
    maximumFractionDigits: 3,
  })
    .format(amount)
    .replace(/\s₫/, ' đ');
}

export function getOrderStatusLabel(status: OrderStatusEnum | string): string {
  const statusLabels: Record<OrderStatusEnum, string> = {
    [OrderStatusEnum.PENDING]: 'Đang chờ',
    [OrderStatusEnum.ACCEPTED]: 'Đã nhận',
    [OrderStatusEnum.DELIVERING]: 'Đang giao hàng',
    [OrderStatusEnum.DELIVERED]: 'Đã hoàn thành',
    [OrderStatusEnum.CANCELED]: 'Đã hủy',
  };
  return statusLabels[status as OrderStatusEnum] ?? 'Không xác định';
}

export function getBannerTypeLabel(type: BannerTypeEnum) {
  const labels: Record<BannerTypeEnum, string> = {
    [BannerTypeEnum.FOOD]: 'Đồ ăn',
    [BannerTypeEnum.ANOTHER_SHOP]: 'Cửa hàng khác',
    [BannerTypeEnum.HOME]: 'Trang chủ',
    [BannerTypeEnum.TRANSPORTATION]: 'Vận chuyển',
  };
  return labels[type] ?? 'Tất cả';
}

export function formatLatLong(input: string | null | undefined) {
  if (!input) return null;

  const [latStr, lngStr] = input.split(',').map((val) => val.trim());

  const lat = parseFloat(latStr);
  const lng = parseFloat(lngStr);

  // Kiểm tra nếu không phải số hợp lệ
  if (isNaN(lat) || isNaN(lng)) return null;

  // Kiểm tra giới hạn giá trị
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;

  return { lat, lng };
}

export function getRoleLabel(role?: RoleEnum | string): string {
  switch (role) {
    case RoleEnum.ADMIN:
      return 'Quản trị viên';
    case RoleEnum.MANAGEMENT:
      return 'Quản lý khu vực';
    default:
      return 'Unknown Role';
  }
}

export const truncateText = (string: string, n: number) => {
  return string?.length > n ? `${string?.slice(0, n)}...` : string;
};

export const formatPriceOrPercentage = (value: number, type: 'price' | 'percentage' | string) => {
  if (type === 'price') {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      //hiển thị đ
    })
      .format(value)
      .replace(/\s₫/, ' đ');
  }
  return `${value}%`;
};

export function formatDateTime(
  input?: string | number | Date,
  options: { includeTime?: boolean; timeZone?: string } = {},
): string {
  if (!input) return '';
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) return '';

  const { includeTime = false, timeZone = 'Asia/Ho_Chi_Minh' } = options;

  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone,
    ...(includeTime
      ? {
          hour: '2-digit',
          minute: '2-digit',
        }
      : {}),
  }).format(date);
}




