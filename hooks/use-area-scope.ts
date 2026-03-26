'use client';

import { useMemo } from 'react';

import { IProfile } from '@/types/auth';
import { RoleEnum } from '@/lib/enums/role';

interface UseAreaScopeProps {
  profile: Pick<IProfile, 'role' | 'areaId'>;
  areaIdFromParams?: number | null;
}

export interface UseAreaScopeResult {
  isAdmin: boolean;
  isManagement: boolean;
  effectiveAreaId?: number;
  canAccessAllAreas: boolean;
  requiresAreaSelection: boolean;
  resolvedAreaId?: number;
}

export function useAreaScope({ profile, areaIdFromParams }: UseAreaScopeProps): UseAreaScopeResult {
  const isAdmin = profile.role === RoleEnum.ADMIN;
  const isManagement = profile.role === RoleEnum.MANAGEMENT;

  const effectiveAreaId = useMemo(() => {
    if (isManagement && profile.areaId) {
      return profile.areaId;
    }

    return areaIdFromParams ?? undefined;
  }, [areaIdFromParams, isManagement, profile.areaId]);

  const canAccessAllAreas = isAdmin;
  const requiresAreaSelection = !effectiveAreaId && !isManagement;
  const resolvedAreaId = effectiveAreaId ?? profile.areaId ?? undefined;

  return {
    isAdmin,
    isManagement,
    effectiveAreaId,
    canAccessAllAreas,
    requiresAreaSelection,
    resolvedAreaId,
  };
}

