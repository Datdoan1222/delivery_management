import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { getSettingByAreaId, getSettingGlobal } from '@/app/(authenticated)/settings/actions';
import SettingFilter from '@/features/settings/components/setting-filter';
import SettingsPageView from '@/features/settings/views/settings-page-view';
import { RoleEnum } from '@/lib/enums/role';
import { searchSettingParamsSchema } from '@/schemas/setting.schema';
import { ISetting } from '@/types/setting';

export default async function SettingsPage(props: {
  searchParams: Promise<{ areaId?: string; page?: string; limit?: string }>;
}) {
  const searchParams = await props.searchParams;
  const settingSearchParams = searchSettingParamsSchema.parse(searchParams);

  const [profile, areas] = await Promise.all([getProfile(), getAreas()]);
  const isAdmin = profile.role === RoleEnum.ADMIN;

  //----------------------------------
  // Get global setting only for admin
  //----------------------------------
  const globalSetting: ISetting | null = isAdmin ? await getSettingGlobal() : null;

  // Get area setting if areaId is provided
  const effectiveAreaId = settingSearchParams.areaId || profile.areaId;


  const areaSetting: ISetting | null = effectiveAreaId
    ? await getSettingByAreaId(effectiveAreaId)
    : null;


  return (
    <div className="space-y-4">
      <SettingsPageView
        areas={areas}
        settingSearchParams={settingSearchParams}
        profile={profile}
        globalSetting={globalSetting}
        areaSetting={areaSetting}
      />
    </div>
  );
}
