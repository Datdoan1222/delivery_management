import { getStoreDetailById } from '@/actions/stores';
import { Main } from '@/components/app-shell/main';
import StoreDetail from '@/features/stores/components/views/store-detail';

export default async function StoreDetailPage({
  params,
}: {
  params: Promise<{ storeId: string }>;
}) {
  const { storeId } = await params;
  const store = await getStoreDetailById(+storeId);

  return (
    <Main>
      <StoreDetail storeId={+storeId} store={store} />
    </Main>
  );
}
