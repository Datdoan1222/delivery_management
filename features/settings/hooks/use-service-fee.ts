import { useState, useEffect } from 'react';
import { getServiceFee } from '@/app/(authenticated)/settings/actions';
import type { IServiceFee } from '@/types/setting';
import { OrderTypeEnum } from '@/types/order.enum';

interface UseServiceFeeParams {
  settingId: number;
  orderType: OrderTypeEnum;
  enabled?: boolean;
}

interface UseServiceFeeReturn {
  data: IServiceFee | undefined;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useServiceFee({
  settingId,
  orderType,
  enabled = true,
}: UseServiceFeeParams): UseServiceFeeReturn {
  const [data, setData] = useState<IServiceFee | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchServiceFee = async () => {
    if (!enabled) return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await getServiceFee({
        settingId,
        type: orderType,
      });
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch service fee'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchServiceFee();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settingId, orderType, enabled]);

  return {
    data,
    isLoading,
    error,
    refetch: fetchServiceFee,
  };
}

