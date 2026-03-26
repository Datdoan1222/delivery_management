'use client';

import { getAreaById } from '@/actions/area';
import { IArea } from '@/types/area';
import { useEffect, useState, useTransition } from 'react';

interface UseAreaByIdResult {
    area: IArea | null;
    isLoading: boolean;
    error: Error | null;
    refetch: () => void;
}

/**
 * Custom hook to fetch area data by ID
 * @param areaId - The ID of the area to fetch
 * @param enabled - Optional flag to enable/disable the fetch (default: true)
 * @returns Object containing area data, loading state, error, and refetch function
 */
export function useAreaById(areaId: number | null | undefined, enabled = true): UseAreaByIdResult {
    const [area, setArea] = useState<IArea | null>(null);
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState<Error | null>(null);

    const fetchArea = () => {
        if (!areaId || !enabled) {
            setArea(null);
            return;
        }

        setError(null);

        startTransition(async () => {
            try {
                const data = await getAreaById(areaId);
                setArea(data);
            } catch (err) {
                setError(err instanceof Error ? err : new Error('Failed to fetch area'));
                setArea(null);
            }
        });
    };

    useEffect(() => {
        fetchArea();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [areaId, enabled]);

    return {
        area,
        isLoading: isPending,
        error,
        refetch: fetchArea,
    };
}
