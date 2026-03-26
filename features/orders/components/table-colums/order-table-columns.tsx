'use client';

import OrderStatusDropdown from '@/features/orders/components/order-status-dropdown';
import { ColumnDef } from '@tanstack/react-table';

import { Skeleton } from '@/components/ui/skeleton';
import { formatVND, getOrderTypeLabel } from '@/lib/code-utils';
import type { Driver } from '@/types/driver.type';
import { IOrder } from '@/types/order';
import { OrderTypeEnum } from '@/types/order.enum';
import {
  CalendarIcon,
  ClockIcon,
  CloudRain,
  Coins,
  Gift,
  MapPin,
  Moon,
  Shield,
  ShoppingCart,
  Truck,
  User,
  UserX,
} from 'lucide-react';
import { DateTime } from 'luxon';
import type React from 'react';
import { useEffect, useState } from 'react';
import { OrderProducts } from './order-product';

export function getOrderTableColumns(): ColumnDef<IOrder>[] {
  return [
    {
      header: 'Mã đơn hàng',
      accessorKey: 'code',
      cell: ({ row }) => {
        return <DateTimeDisplay order={row.original} />;
      },
    },
    {
      header: 'Điểm lấy',
      cell: ({ row }) => <PickupDelivery order={row.original} />,
    },
    {
      header: 'Sản phẩm',
      accessorFn: (row) => row.orderDetails,
      cell: ({ row }) => <OrderProducts orderDetails={row.original?.orderDetails || []} />,
    },
    {
      header: 'Tổng tiền',
      accessorKey: 'total',
      cell: ({ row }) => <OrderTotal order={row.original} />,
    },
    {
      header: 'Người giao',
      accessorKey: 'deliver.fullName',
      cell: ({ row }) => {
        const cancelReason = row.original.reasonDeliverCancelOrder[0]?.reason || '';
        const driver = row.original.deliver;
        return <OrderDriverInfo driver={driver} reason={cancelReason} />;
      },
    },
    {
      header: 'Trạng thái',
      accessorKey: 'status',
      cell: ({ row }) => {
        const order = row.original;
        return (
          <div className={`flex items-center justify-start space-x-2`}>
            <OrderStatusDropdown orderId={order.id} status={order.status} />
          </div>
        );
      },
    },
  ];
}

//----------------------------------------------------------------------------------------------------------
// DATE TIME DISPLAY
//----------------------------------------------------------------------------------------------------------
interface DateTimeDisplayProps {
  order: IOrder;
}

export function DateTimeDisplay({ order }: DateTimeDisplayProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setMounted(true);
    }, 100);
  }, []);

  const { code, createdAt, acceptedAt, completedAt, canceledAt, type } = order;
  const dt = DateTime.fromISO(createdAt);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'received':
        return 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20';
      case 'completed':
        return 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20';
      case 'cancelled':
        return 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  const orderTimestamps = [];

  if (acceptedAt) {
    orderTimestamps.push({
      label: 'Nhận đơn',
      timestamp: acceptedAt,
      status: 'received' as const,
    });
  }

  if (completedAt) {
    orderTimestamps.push({
      label: 'Hoàn thành đơn',
      timestamp: completedAt,
      status: 'completed' as const,
    });
  }

  if (canceledAt) {
    orderTimestamps.push({
      label: 'Hủy đơn',
      timestamp: canceledAt,
      status: 'cancelled' as const,
    });
  }

  return (
    <div className="space-y-3 w-full min-w-[140px]">
      <div className="text-sm font-semibold ">{code}</div>
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs ">
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="h-3 w-3 " />
            {mounted ? dt.toFormat('HH:mm') : <Skeleton className="h-3 w-10" />}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs ">
          <span className="inline-flex items-center gap-1">
            <CalendarIcon className="h-3 w-3 " />
            {dt.toFormat('dd/MM/yyyy')}
          </span>
        </div>
      </div>

      {orderTimestamps.length > 0 && (
        <div className="space-y-2 border-t pt-2 border-">
          <div className="text-xs font-medium ">Thời gian</div>
          {orderTimestamps.map((orderTime, index) => {
            const orderDt = DateTime.fromISO(orderTime.timestamp);
            return (
              <div key={index} className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${getStatusColor(orderTime.status)}`}
                >
                  {orderTime.label}
                </span>
                <div className="flex flex-col items-end text-xs text-gray-600 dark:text-gray-300">
                  <span>
                    {mounted ? orderDt.toFormat('HH:mm') : <Skeleton className="h-3 w-10" />}
                  </span>
                  <span>
                    {mounted ? orderDt.toFormat('dd/MM/yyyy') : <Skeleton className="h-3 w-10" />}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {type && (
        <div className="inline-flex items-center rounded-full bg-primary/10 px-2 py-1">
          <span className="text-xs font-medium text-primary">{getOrderTypeLabel(type)}</span>
        </div>
      )}
    </div>
  );
}

//----------------------------------------------------------------------------------------------------------
// ORDER PICKUP DELIVERY
//----------------------------------------------------------------------------------------------------------
interface PickupDeliveryProps {
  order: IOrder;
}

export function PickupDelivery({ order }: PickupDeliveryProps) {
  return (
    <div className="space-y-4 w-full min-w-[250px]">
      <div className="space-y-2">
        <div className="text-xs font-medium capitalize">Điểm lấy hàng</div>
        <div className="space-y-1">
          <div className="text-sm ">
            {(() => {
              switch (order.type) {
                case OrderTypeEnum.DELIVERY:
                case OrderTypeEnum.TRANSPORTATION:
                  return (
                    <div className="flex items-center gap-2">
                      <span className="font-medium dark:text-gray-100">
                        {order?.user?.fullName}
                      </span>
                      <span className="text-gray-400 dark:text-gray-500">•</span>
                      <span className="text-gray-600 dark:text-gray-300">{order?.user?.phone}</span>
                    </div>
                  );
                default:
                  return (
                    <div className="flex items-center gap-2">
                      <span className="font-medium whitespace-normal dark:text-gray-100">
                        {order.store?.name}
                      </span>
                      <span className="text-gray-400 dark:text-gray-500">•</span>
                      <span className="text-gray-600 dark:text-gray-300">
                        {order?.store?.user?.phone}
                      </span>
                    </div>
                  );
              }
            })()}
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 w-[250px] whitespace-normal">
            {order?.addressFrom}
          </p>
        </div>
      </div>

      <div className="space-y-2 border-t pt-3">
        <div className="text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wide">
          Điểm giao
        </div>
        <div className="space-y-1">
          <div className="text-sm text-gray-900 dark:text-gray-100">
            {(() => {
              switch (order.type) {
                case OrderTypeEnum.ANOTHER_SHOP:
                case OrderTypeEnum.DELIVERY:
                  return (
                    <div className="flex items-center gap-2">
                      <span className="font-medium dark:text-gray-100">
                        {order?.nameForContact}
                      </span>
                      <span className="text-gray-400 dark:text-gray-500">•</span>
                      <span className="text-gray-600 dark:text-gray-300">
                        {order?.phoneForContact}
                      </span>
                    </div>
                  );
                default:
                  return (
                    <div className="flex items-center gap-2">
                      <span className="font-medium dark:text-gray-100">{order.user?.fullName}</span>
                      <span className="text-gray-400 dark:text-gray-500">•</span>
                      <span className="text-gray-600 dark:text-gray-300">{order.user?.phone}</span>
                    </div>
                  );
              }
            })()}
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 whitespace-normal">
            {order?.addressTo}
          </p>
        </div>
      </div>
    </div>
  );
}

//----------------------------------------------------------------------------------------------------------
// ORDER TOTAL
//----------------------------------------------------------------------------------------------------------
interface OrderTotalProps {
  order: IOrder;
}

interface OrderTotalItemProps {
  label: string;
  value: string;
  icon: React.ReactNode;
}
interface OrderTotalResultProps extends Pick<OrderTotalItemProps, 'label' | 'value'> { }

const OrderTotalItem = ({ label, value, icon }: OrderTotalItemProps) => {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="flex items-center gap-1 ">
        {icon}
        {label}
      </span>
      <span className="font-medium ">{value}</span>
    </div>
  );
};

const OrderTotalResult = ({ label, value }: OrderTotalResultProps) => {
  return (
    <div className="border-t pt-3 mt-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{label}:</span>
        <span className="text-base font-bold text-primary bg-primary/10 px-2 py-1 rounded">
          {value}
        </span>
      </div>
    </div>
  );
};

export function OrderTotal({ order }: OrderTotalProps) {
  return (
    <div className="w-[220px] space-y-3">
      <OrderTotalItem
        label="Quãng đường"
        value={`${order.distance || 0} km`}
        icon={<MapPin className="h-3 w-3" />}
      />
      <OrderTotalItem
        label="Tiền hàng"
        value={formatVND(order.totalProduct || 0)}
        icon={<ShoppingCart className="h-3 w-3" />}
      />
      <OrderTotalItem
        label="Phí ship"
        value={formatVND(order.totalDelivery || 0)}
        icon={<Truck className="h-3 w-3" />}
      />
      {order.isRain && (
        <OrderTotalItem
          label="Phí thời tiết xấu"
          value={formatVND(order.rainFee || 0)}
          icon={<CloudRain className="h-3 w-3" />}
        />
      )}
      {order.isNight && (
        <OrderTotalItem
          label="Phí đêm khuya"
          value={formatVND(order.nightFee || 0)}
          icon={<Moon className="h-3 w-3" />}
        />
      )}
      {order.coinUsed > 0 && (
        <OrderTotalItem
          label="Xu đã sử dụng"
          value={formatVND(order.coinUsed || 0)}
          icon={<Coins className="h-3 w-3" />}
        />
      )}
      <OrderTotalItem
        label="Phí dịch vụ"
        value={formatVND(order.userServiceFee || 0)}
        icon={<Shield className="h-3 w-3" />}
      />
      {order.totalVoucher > 0 && (
        <OrderTotalItem
          label="Voucher"
          value={formatVND(order.totalVoucher)}
          icon={<Gift className="h-3 w-3" />}
        />
      )}

      <OrderTotalResult label="Tổng cộng" value={formatVND(order.total || 0)} />
    </div>
  );
}

//----------------------------------------------------------------------------------------------------------
// ORDER DRIVER INFO
//----------------------------------------------------------------------------------------------------------

interface OrderDriverInfoProps {
  driver?: Driver;
  reason?: string;
}

export function OrderDriverInfo({ driver, reason }: OrderDriverInfoProps) {
  return (
    <div className="flex flex-col space-y-2 w-full">
      <div className="flex items-center space-x-3 w-full max-w-[300px]">
        {driver?.fullName ? (
          <>
            <div className="shrink-0">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-4 w-4 text-primary" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{driver.fullName}</p>
              {driver.phone && (
                <p className="text-xs text-muted-foreground truncate">{driver.phone}</p>
              )}
              {driver.location?.address && (
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {driver.location.address}
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="shrink-0">
              <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                <UserX className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-muted-foreground italic">Chưa có người giao</p>
            </div>
          </>
        )}
      </div>

      {reason && (
        <div className="text-sm text-muted-foreground bg-muted/50 px-2 py-1 rounded-md">
          <span className="font-medium">Lý do hủy:</span>
          <span className="ml-1 whitespace-normal">{reason}</span>
        </div>
      )}
    </div>
  );
}
