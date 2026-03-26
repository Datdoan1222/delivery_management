'use client';

import ShipperChargeConfigCard from '@/app/(authenticated)/settings/_components/shipper-charge-config-card';
import StoreServiceFeeCard from '@/app/(authenticated)/settings/_components/store-service-fee-card';
import BannerCard from '@/features/settings/components/cards/banner-card';
import DeliveryRegionCard from '@/features/settings/components/cards/delivery-region-card';
import HotlineInfo from '@/features/settings/components/cards/hotline-info';
import MaxRadiusConfigCard from '@/features/settings/components/cards/max-radius-config-card';
import MaxStoreConfigCard from '@/features/settings/components/cards/max-store-config-card';
import NotificationCard from '@/features/settings/components/cards/notification-card';
import SurchargeConfigCard from '@/features/settings/components/cards/surcharge-config-card';
import SettingTitle from '@/features/settings/components/setting-title';
import { useAreaScope } from '@/hooks/use-area-scope';
import { RoleEnum } from '@/lib/enums/role';
import { SearchSettingParams } from '@/schemas/setting.schema';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { ISetting } from '@/types/setting';
import { cn } from '@/lib/utils';
import { Cog, DollarSign, MapPinned } from 'lucide-react';
import { useMemo, useTransition } from 'react';
import DistanceFeeConfigCard from '../components/cards/distance-fee-config-card';
import ImportExcelProductCard from '../components/cards/import-excel-product-card';
import ServiceFeeConfigCard from '../components/cards/service-fee-config-card';
import TimeAppConfigCard from '../components/cards/time-app-config-card';
import SettingFilter from '../components/setting-filter';
import SelectAreaPlaceholder from '../components/shared/select-area-placeholder';

interface SettingListProps {
  settingSearchParams: SearchSettingParams;
  profile: IProfile;
  globalSetting: ISetting | null;
  areaSetting: ISetting | null;
  areas: IArea[];
}

export default function SettingsPageView({
  areas,
  settingSearchParams,
  profile,
  globalSetting,
  areaSetting,
}: SettingListProps) {
  const { canAccessAllAreas, isManagement, effectiveAreaId , isAdmin } = useAreaScope({
    profile,
    areaIdFromParams: settingSearchParams.areaId,
  });
  const [isPending, startTransition] = useTransition();

  const shouldShowGlobalSection = useMemo(
    () => canAccessAllAreas || isManagement,
    [canAccessAllAreas, isManagement],
  );

  const hasAreaSettings = useMemo(
    () => Boolean(effectiveAreaId && areaSetting),
    [effectiveAreaId, areaSetting],
  );

  return (
    <>
      <SettingFilter
        areas={areas}
        isPending={isPending}
        isAdmin={isAdmin}
        startTransition={startTransition}
      />
      <div className="space-y-6 md:p-4">
        {shouldShowGlobalSection && (
          <section className="space-y-4">
            <SettingTitle icon={Cog} title="Thiết Lập Chung" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {canAccessAllAreas && globalSetting && (
                <>
                  <MaxStoreConfigCard setting={globalSetting} />
                  <MaxRadiusConfigCard setting={globalSetting} />
                </>
              )}
              <ImportExcelProductCard />
            </div>
          </section>
        )}

        <section className="space-y-4">
          <SettingTitle icon={MapPinned} title="Thiết Lập Khu Vực" />

          <div className="relative">
            <div
              className={cn(
                'transition-opacity duration-300 ease-in-out',
                isPending && 'pointer-events-none opacity-40',
              )}
            >
              {hasAreaSettings ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    <BannerCard areaId={effectiveAreaId!} />
                    <NotificationCard areaId={effectiveAreaId!} />
                  </div>

                  <div className="space-y-4">
                    <SettingTitle icon={DollarSign} title="Thiết Lập Cơ Bản" variant="secondary" />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 h-fit">
                      <DeliveryRegionCard areaId={effectiveAreaId!} />
                      <TimeAppConfigCard setting={areaSetting!} />
                      <HotlineInfo setting={areaSetting!} />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <SettingTitle
                      icon={DollarSign}
                      title="Thiết Lập Chi Phí Giao Hàng"
                      variant="secondary"
                    />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                      <DistanceFeeConfigCard areaId={effectiveAreaId!} setting={areaSetting!} />
                      <ServiceFeeConfigCard areaId={effectiveAreaId!} setting={areaSetting!} />
                      <SurchargeConfigCard setting={areaSetting!} />
                      <StoreServiceFeeCard areaId={effectiveAreaId!} setting={areaSetting!} />
                      <ShipperChargeConfigCard areaId={effectiveAreaId!} setting={areaSetting!} />
                    </div>
                  </div>
                </div>
              ) : (
                <SelectAreaPlaceholder />
              )}
            </div>

            {isPending && (
              <div className="absolute inset-0 bg-background/80 dark:bg-background/90 backdrop-blur-sm flex items-center justify-center z-20 rounded-lg">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                  <span className="text-sm font-medium text-muted-foreground">Đang tải cài đặt khu vực...</span>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
