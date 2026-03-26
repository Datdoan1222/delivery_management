'use server';

import { revalidateTag } from 'next/cache';

export async function revalidateStoreRequestsCount() {
  revalidateTag('store-requests-count', { expire: 0 });
}

export async function revalidateTransactionRequestsCount() {
  revalidateTag('transaction-requests-count', { expire: 0 });
}
