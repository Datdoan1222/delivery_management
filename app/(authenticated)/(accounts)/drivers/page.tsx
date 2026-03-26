import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import DriversPageView from '@/features/drivers/components/views/drivers-page-view';
import { driverSearchParamsSchema } from '@/schemas/driver.schema';
import { getDriversWithPagination } from '../../../../actions/drivers';

export default async function DriverPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const driverSearchParams = driverSearchParamsSchema.parse(searchParams);

  const [driversWithPagination, profile, areas] = await Promise.all([
    getDriversWithPagination(driverSearchParams),
    getProfile(),
    getAreas(),
  ]);

  return (
    <DriversPageView
      driversWithPagination={driversWithPagination}
      profile={profile}
      areas={areas}
    />
  );
}
