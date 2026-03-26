import VouchersPageView from '@/features/vouchers/views/vouchers-page-view';
import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { getVouchersWithPagination } from '@/actions/vouchers';
import { voucherSearchParamsSchema } from '@/schemas/voucher.schema';

export default async function VouchersStoresPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const params = voucherSearchParamsSchema.parse({
    ...searchParams,
    isApp: false,
  });

  const [vouchersWithPagination, profile, areas] = await Promise.all([
    getVouchersWithPagination(params),
    getProfile(),
    getAreas(),
  ]);

  return (
    <VouchersPageView
      vouchersWithPagination={vouchersWithPagination}
      profile={profile}
      areas={areas}
    />
  );
}
