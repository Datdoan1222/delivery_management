'use client';

import { useCallback, useEffect, useState } from 'react';

import { toggleProductStatus } from '@/actions/products';
import { Product } from '@/types/product';

interface UseProductStatusResult {
  productStatus: Record<number, boolean>;
  pendingStatus: Record<number, boolean>;
  toggleStatus: (productId: number, nextValue: boolean) => Promise<void>;
}

export function useProductStatus(products: Product[]): UseProductStatusResult {
  const [productStatus, setProductStatus] = useState<Record<number, boolean>>({});
  const [pendingStatus, setPendingStatus] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const initialStatus: Record<number, boolean> = {};
    for (const product of products) {
      initialStatus[product.id] = !(product.isLocked ?? false);
    }
    setProductStatus(initialStatus);
    setPendingStatus({});
  }, [products]);

  const toggleStatus = useCallback(async (productId: number, nextValue: boolean) => {
    const previousValue = productStatus[productId];

    setProductStatus((prev) => ({
      ...prev,
      [productId]: nextValue,
    }));
    setPendingStatus((prev) => ({
      ...prev,
      [productId]: true,
    }));

    try {
      const response = await toggleProductStatus(productId, !nextValue);
      if (!response.status) {
        throw new Error(response.message);
      }

      const updatedIsLocked =
        typeof response.data?.isLocked === 'boolean'
          ? !response.data.isLocked
          : nextValue;
      setProductStatus((prev) => ({
        ...prev,
        [productId]: updatedIsLocked,
      }));
    } catch (error) {
      console.error('Failed to update product status', error);
      setProductStatus((prev) => ({
        ...prev,
        [productId]: previousValue ?? !nextValue,
      }));
    } finally {
      setPendingStatus((prev) => {
        const nextState = { ...prev };
        delete nextState[productId];
        return nextState;
      });
    }
  }, [productStatus]);

  return {
    productStatus,
    pendingStatus,
    toggleStatus,
  };
}
