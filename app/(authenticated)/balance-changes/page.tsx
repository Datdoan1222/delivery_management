import { getBalanceChangesWithPagination } from '@/actions/balance-changes';
import BalanceChangePageView from '@/features/balance-changes/views/balance-change-page-view';
import { balanceChangesSearchParamsSchema } from '@/schemas/transaction.schema';
export default async function UserPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const balanceChangesParams = balanceChangesSearchParamsSchema.parse(searchParams);

  const balanceChangesWithPagination = await getBalanceChangesWithPagination(balanceChangesParams);
  return <BalanceChangePageView balanceChangesWithPagination={balanceChangesWithPagination} />;
}
