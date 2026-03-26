import { getSelectStores } from '@/actions/stores';
import { getAreas } from '@/actions/area';
import { canAccessAllAreas } from '@/actions/auth';
import AnalyticStoreList from '@/features/analytics/stores/analytic-store-list';
import StoresAnalyticFilter from '@/features/analytics/stores/stores-analytic-filter';
import { analyticStoreParamsSchema } from '@/schemas/analytic.schema';
import { getStoreAnalytic } from '../../../../actions/analytics';
import StoreOverview from '../../../../features/analytics/stores/store-overview';

export default async function Page(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const analyticStoreParams = analyticStoreParamsSchema.parse(searchParams);

  const [areas, stores, storeAnalytic, isAdmin] = await Promise.all([
    getAreas(),
    getSelectStores(analyticStoreParams),
    getStoreAnalytic(analyticStoreParams),
    canAccessAllAreas(),
  ]);

  return (
    <div className="space-y-6">
      <StoresAnalyticFilter stores={stores} areas={areas} isAdmin={isAdmin} />
      <StoreOverview storeAnalytic={storeAnalytic} />
      <AnalyticStoreList storeAnalytic={storeAnalytic} />
    </div>
  );
}
