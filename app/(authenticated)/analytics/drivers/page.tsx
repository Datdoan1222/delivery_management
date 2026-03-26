import AnalyticDriverList from '@/features/analytics/drivers/analytic-driver-list';
import DriverOverview from '@/features/analytics/drivers/driver-overview';
import DriversAnalyticFilter from '@/features/analytics/drivers/drivers-analytic-filter';
import { getSelectDrivers } from '@/actions/drivers';
import { getAreas } from '@/actions/area';
import { canAccessAllAreas } from '@/actions/auth';
import { analyticDriverParamsSchema } from '@/schemas/analytic.schema';
import { getDriverAnalytic } from '../../../../actions/analytics';

export default async function Page(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const driverSearchParams = analyticDriverParamsSchema.parse(searchParams);

  const [areas, drivers, analyticDrivers, isAdmin] = await Promise.all([
    getAreas(),
    getSelectDrivers(driverSearchParams),
    getDriverAnalytic(driverSearchParams),
    canAccessAllAreas(),
  ]);

  return (
    <div className="space-y-6">
      <DriversAnalyticFilter drivers={drivers} areas={areas} isAdmin={isAdmin} />
      <DriverOverview analyticDrivers={analyticDrivers} />
      <AnalyticDriverList analyticDrivers={analyticDrivers} />
    </div>
  );
}
