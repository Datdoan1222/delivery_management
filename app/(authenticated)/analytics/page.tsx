import { getAreas } from '@/actions/area';
import { canAccessAllAreas } from '@/actions/auth';
import AnalyticTotalList from '@/features/analytics/total/analytic-total-list';
import TotalOverview from '@/features/analytics/total/total-overview';
import { analyticTotalParamsSchema } from '@/schemas/analytic.schema';
import TotalAnalyticFilter from '../../../features/analytics/total/total-analytic-filter';
import { getTotalAnalytics } from '../../../actions/analytics';

export default async function AnalyticPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const params = analyticTotalParamsSchema.parse(searchParams);

  const [totalAnalytics, areas, isAdmin] = await Promise.all([
    getTotalAnalytics(params),
    getAreas(),
    canAccessAllAreas(),
  ]);

  return (
    <div className="space-y-6">
      <TotalAnalyticFilter areas={areas} isAdmin={isAdmin} />
      <TotalOverview totalAnalytics={totalAnalytics} />
      <AnalyticTotalList totalAnalytics={totalAnalytics} />
    </div>
  );
}
