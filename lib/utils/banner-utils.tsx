'use client';

import { BannerTypeEnum } from '@/types/banner.enum';
import { Globe, Home, Store, Truck, UtensilsCrossed } from 'lucide-react';
import { ReactNode } from 'react';

export function getBannerTypeIcon(type?: BannerTypeEnum | string): ReactNode {
  switch (type) {
    case BannerTypeEnum.FOOD:
      return <UtensilsCrossed className="h-4 w-4 text-orange-600" />;
    case BannerTypeEnum.ANOTHER_SHOP:
      return <Store className="h-4 w-4 text-blue-600" />;
    case BannerTypeEnum.HOME:
      return <Home className="h-4 w-4 text-green-600" />;
    case BannerTypeEnum.TRANSPORTATION:
      return <Truck className="h-4 w-4 text-purple-600" />;
    default:
      return <Globe className="h-4 w-4 text-gray-500" />;
  }
}

