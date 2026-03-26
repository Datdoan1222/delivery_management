'use server';

import { api } from '@/lib/api';
import { BalanceChangesSearchParams } from '@/schemas/transaction.schema';
import { IPaginationRes } from '@/types/global.type';
import { TransactionLog } from '@/types/transaction.type';

export async function getBalanceChangesWithPagination(params: BalanceChangesSearchParams) {
  return api.getWithParams<IPaginationRes<TransactionLog>>('/api/transactions/my', params);
}
