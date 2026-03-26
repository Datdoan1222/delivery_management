import {
  Filter,
  Package,
  Store,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';
import { OrderTypeEnum } from '@/types/order.enum';

/**
 * Get icon component for order type
 * @param type - Order type enum or string
 * @returns React component for the icon
 */
export function getOrderIcon(type: OrderTypeEnum | string) {
  switch (type) {
    case 'all':
      return <Filter className="h-4 w-4 text-slate-600" />;
    case OrderTypeEnum.FOOD:
      return <UtensilsCrossed className="h-4 w-4 text-orange-600" />;
    case OrderTypeEnum.DELIVERY:
      return <Package className="h-4 w-4 text-blue-600" />;
    case OrderTypeEnum.TRANSPORTATION:
      return <Truck className="h-4 w-4 text-green-600" />;
    case OrderTypeEnum.ANOTHER_SHOP:
      return <Store className="h-4 w-4 text-purple-600" />;
    default:
      return <Filter className="h-4 w-4 text-slate-600" />;
  }
}

