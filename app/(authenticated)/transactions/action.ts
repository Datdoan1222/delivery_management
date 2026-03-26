'use server';
import { api } from '@/lib/api';
import {
  HistoryTransactionsSearchParams,
  TransactionSearchParams,
} from '@/schemas/transaction.schema';
import { IPaginationRes } from '@/types/global.type';
import {
  AcceptDepositResponse,
  RejectDepositResponse,
  Transaction,
} from '@/types/transaction.type';
import { cookies } from 'next/headers';
import qs from 'qs';

export async function getTransactionRequestsCount() {
  return await api.get<number>('/api/transactions/total', {
    next: {
      tags: ['transaction-requests-count'],
    },
  });
}

export async function getTransactionsWithPagination(
  params: TransactionSearchParams,
): Promise<IPaginationRes<Transaction>> {
  return await api.getWithParams<IPaginationRes<Transaction>>('/api/transactions', params);
}

export async function fetchTransactions(params: TransactionSearchParams) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required to fetch transactions');
  }
  const queryString = qs.stringify(params, { skipNulls: true });
  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL + '/api/transactions?' + queryString,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );
  if (!response.ok) {
    throw new Error('Failed to fetch transactions');
  }
  return (await response.json()) as Promise<IPaginationRes<Transaction>>;
}

export async function acceptTransactionAction(
  transactionId: number,
): Promise<AcceptDepositResponse> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required to perform this action');
  }
  const queryString = qs.stringify({ transactionId });
  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL + '/api/transactions/approve' + '?' + queryString,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );
  if (!response.ok) {
    return {
      success: false,
      isServerError: response.status >= 500,
      message: 'Chấp nhận nạp thất bại',
    };
  }
  return {
    success: true,
    message: 'Chấp nhận nạp thành công',
  };
}

export async function rejectTransactionAction(
  transactionId: number,
): Promise<RejectDepositResponse> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    throw new Error('Access token is required to perform this action');
  }
  const queryString = qs.stringify({ transactionId });
  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL + '/api/transactions/reject' + '?' + queryString,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );
  if (!response.ok) {
    return {
      success: false,
      isServerError: response.status >= 500,
      message: 'Từ chối nạp thất bại',
    };
  }
  return {
    success: true,
    message: 'Từ chối nạp thành công',
  };
}

export async function getRecordTransactions(params: HistoryTransactionsSearchParams) {
  return await api.getWithParams<IPaginationRes<Transaction>>('/api/transactions/record', params);
}
