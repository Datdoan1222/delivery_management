import { getTransactionsWithPagination } from '@/app/(authenticated)/transactions/action';
import TransactionsPageView from '@/features/transactions/views/transactions-page-view';
import { transactionSearchParamsSchema } from '@/schemas/transaction.schema';

export default async function Page(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const transactionSearchParams = transactionSearchParamsSchema.parse(searchParams);
  const transactionsWithPagination = await getTransactionsWithPagination(transactionSearchParams);
  return <TransactionsPageView transactionsWithPagination={transactionsWithPagination} />;
}
