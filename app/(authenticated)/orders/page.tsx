import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { getOrdersWithPagination } from '@/actions/orders';
import OrderPageView from '@/features/orders/components/views/order-page-view';
import { orderSearchParamsSchema } from '@/schemas/order.schema';

export default async function OrderPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const orderSearchParams = orderSearchParamsSchema.parse(searchParams);
  const [areas, profile , orderPaginationData] = await Promise.all([getAreas(), getProfile(), getOrdersWithPagination(orderSearchParams)]);
  return <OrderPageView areas={areas} profile={profile} orderPaginationData={orderPaginationData} />;
}
