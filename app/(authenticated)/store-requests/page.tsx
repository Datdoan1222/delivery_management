import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { fetchStoreRequests } from '@/app/(authenticated)/store-requests/action';
import StoreRequestsPageView from '@/features/store-requests/views/store-requests-page-view';
import { storeRequestsSearchParamsSchema } from '@/schemas/store-request.schema';

export default async function StoreRequestsPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const params = storeRequestsSearchParamsSchema.parse(searchParams);

  const [profile, areas, storeRequestsWithPagination] = await Promise.all([
    getProfile(),
    getAreas(),
    fetchStoreRequests(params),
  ]);

  return (
    <StoreRequestsPageView
      storeRequestsWithPagination={storeRequestsWithPagination}
      profile={profile}
      areas={areas}
    />
  );
}
