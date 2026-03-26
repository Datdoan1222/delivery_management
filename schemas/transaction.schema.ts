import { z } from 'zod';
import { paginationSchema } from '@/schemas/global.schema';

export const transactionSearchParamsSchema = paginationSchema.extend({
  areaId: z.coerce.number().optional(),
});

export type TransactionSearchParams = z.infer<typeof transactionSearchParamsSchema>;

export const historyTransactionsSearchParamsSchema = paginationSchema.extend({
  deliverId: z.coerce.number().optional(), // Optional, can be used to filter by deliver ID
});

export type HistoryTransactionsSearchParams = z.infer<typeof historyTransactionsSearchParamsSchema>;


export const balanceChangesSearchParamsSchema = paginationSchema.extend({
  areaId: z.coerce.number().optional(),
  from: z.string().optional(), // Optional
  to: z.string().optional(), // Optional
});

export type BalanceChangesSearchParams = z.infer<typeof balanceChangesSearchParamsSchema>;
