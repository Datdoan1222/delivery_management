import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { getDeliveryRegionsWithPagination } from '@/actions/delivery-regions';
import { BackButton } from '@/components/app-shell/back-button';
import DeliveryRegionsPageView from '@/features/delivery-regions/views/delivery-regions-page-view';
import CreateDeliveryRegionForm from '@/features/delivery-regions/forms/create-delivery-region-form';
import { PageHeader } from '@/components/layout/page-header';
import { Main } from '@/components/app-shell/main';
import { deliveryRegionsSearchParamsSchema } from '@/schemas/delivery-regions.schema';
import { notFound } from 'next/navigation';

export default async function Page(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const deliveryRegionsSearchParams = deliveryRegionsSearchParamsSchema.parse(searchParams);

  const [areas, profile, deliveryRegionsWithPagination] = await Promise.all([
    getAreas(),
    getProfile(),
    getDeliveryRegionsWithPagination(deliveryRegionsSearchParams),
  ]);
  //------------------------------------------------
  // Nếu không có areaId thì trả về page not found
  //------------------------------------------------
  if (!deliveryRegionsSearchParams.areaId) {
    return notFound();
  }

  return (
    <Main>
      <div className="mb-2 flex flex-col flex-wrap  justify-between space-y-4 gap-x-4">
        <PageHeader
          title="Quản lý khu vực giao"
          description="Xem và quản lý các khu vực giao hàng"
        />
        <div className="flex w-full justify-between  gap-2">
          <BackButton />
          <CreateDeliveryRegionForm areas={areas} profile={profile} />
        </div>
      </div>
      <DeliveryRegionsPageView deliveryRegionsWithPagination={deliveryRegionsWithPagination} />
    </Main>
  );
}
