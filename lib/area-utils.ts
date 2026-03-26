import { RoleEnum } from '@/lib/enums/role';
import { IProfile } from '@/types/auth';

/**
 * Lấy areaId ưu tiên theo rule:
 * - Nếu ADMIN và có areaId từ query param → dùng areaId query
 * - Ngược lại → dùng areaId từ profile
 * - Nếu không có areaId từ query param và profile → undefined
 */
export function getEffectiveAreaId(
  profile: IProfile,
  areaIdFromQuery?: number | null,
): number | undefined {
  if (profile.role === RoleEnum.ADMIN && areaIdFromQuery != null) {
    return areaIdFromQuery;
  }

  return profile.areaId ?? undefined;
}
