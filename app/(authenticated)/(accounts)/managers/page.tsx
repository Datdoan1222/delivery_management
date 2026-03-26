import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { getManagersWithPagination } from '@/actions/managers';
import ManagersPageView from '@/features/managers/components/views/managers-page-view';
import { managerSearchParamsSchema } from '@/schemas/manager.schema';

export default async function ManagerPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const params = managerSearchParamsSchema.parse(searchParams);

  const [profile, managersWithPagination] = await Promise.all([
    getProfile(),
    getManagersWithPagination(params),
  ]);

  return (
    <ManagersPageView
      managersWithPagination={managersWithPagination}
      profile={profile}
    />
  );
}
