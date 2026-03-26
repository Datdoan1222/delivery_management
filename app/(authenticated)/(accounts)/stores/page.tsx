import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { getStoresWithPagination } from '@/actions/stores';
import StoresPageView from '@/features/stores/components/views/stores-page-view';
import { storeSearchParamsSchema } from '@/schemas/store.schema';

export default async function StorePage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const storeSearchParams = storeSearchParamsSchema.parse(searchParams);

  const [storesWithPagination, profile, areas] = await Promise.all([
    getStoresWithPagination(storeSearchParams),
    getProfile(),
    getAreas(),
  ]);

  return (
    <StoresPageView
      storesWithPagination={storesWithPagination}
      profile={profile}
      areas={areas}
    />
  );
}
