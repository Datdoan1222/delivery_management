'use client';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { formatNumber, getVoucherTypeLabel } from '@/lib/code-utils';
import { getVoucherById } from '@/actions/vouchers';
import { format } from 'date-fns';
import { CalendarDays, Clock, Gift, ShoppingCart, Ticket, Users } from 'lucide-react';
import { useEffect, useState, useTransition } from 'react';
import { Voucher } from '@/types/voucher.type';
import { VoucherStatusEnum } from '@/types/voucher-status.enum';
import { getVoucherStatusConfig } from '@/features/vouchers/utils/voucher-status-config';

interface DetailVoucherCardProps {
  voucherId: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function DetailVoucherDialog({
  voucherId,
  setIsOpen,
  isOpen,
}: DetailVoucherCardProps) {
  const [voucher, setVoucher] = useState<Voucher | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!isOpen) {
      // Reset voucher when dialog closes
      setVoucher(null);
      return;
    }

    // Fetch voucher when dialog opens
    setIsLoading(true);
    startTransition(async () => {
      try {
        const data = await getVoucherById(voucherId);
        setVoucher(data);
      } catch (error) {
        console.error('Error fetching voucher:', error);
      } finally {
        setIsLoading(false);
      }
    });
  }, [isOpen, voucherId]);

  const isPendingState = isLoading || isPending;
  const formatDate = (date: Date | string) => {
    if (typeof date === 'string') {
      date = new Date(date);
    }
    return format(date, 'dd/MM/yyyy HH:mm');
  };
  if (isPendingState || !voucher) {
    return (
      <Dialog
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) {
            setIsOpen(false);
          }
        }}
      >
        <DialogContent className="[&>button]:hidden">
          <DialogHeader>
            <DialogTitle className="sr-only">Đang tải chi tiết voucher</DialogTitle>
            <div className="flex items-start justify-between gap-4 p-1">
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div className="shrink-0 mt-0.5">
                  <div className="h-5 w-5 bg-muted rounded animate-pulse" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="h-6 bg-muted rounded animate-pulse mb-2 w-32" />
                  <div className="h-4 bg-muted rounded animate-pulse w-24" />
                </div>
              </div>
              <div className="shrink-0">
                <div className="h-6 w-16 bg-muted rounded-full animate-pulse" />
              </div>
            </div>
          </DialogHeader>

          <div className="w-full border-none shadow-none py-0 ">
            <div className="space-y-4 p-0">
              {/* Giá trị voucher skeleton */}
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="h-5 w-5 bg-muted rounded animate-pulse mx-auto mb-1" />
                <div className="h-8 bg-muted rounded animate-pulse mb-1 w-24 mx-auto" />
                <div className="h-3 bg-muted rounded animate-pulse w-20 mx-auto" />
              </div>

              {/* Thời gian skeleton */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 bg-muted rounded animate-pulse" />
                  <div className="flex-1">
                    <div className="h-3 bg-muted rounded animate-pulse mb-1 w-12" />
                    <div className="h-4 bg-muted rounded animate-pulse w-20" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 bg-muted rounded animate-pulse" />
                  <div className="flex-1">
                    <div className="h-3 bg-muted rounded animate-pulse mb-1 w-12" />
                    <div className="h-4 bg-muted rounded animate-pulse w-20" />
                  </div>
                </div>
              </div>

              {/* Điều kiện skeleton */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 bg-muted rounded animate-pulse" />
                    <div className="h-3 bg-muted rounded animate-pulse w-16" />
                  </div>
                  <div className="h-4 bg-muted rounded animate-pulse w-16" />
                </div>

                <div className="w-full bg-muted rounded-full h-1.5 animate-pulse">
                  <div className="bg-muted-foreground/30 h-1.5 rounded-full w-1/3" />
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 bg-muted rounded animate-pulse" />
                    <div className="flex-1">
                      <div className="h-3 bg-muted rounded animate-pulse mb-1 w-16" />
                      <div className="h-4 bg-muted rounded animate-pulse w-12" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 bg-muted rounded animate-pulse" />
                    <div className="flex-1">
                      <div className="h-3 bg-muted rounded animate-pulse mb-1 w-20" />
                      <div className="h-4 bg-muted rounded animate-pulse w-16" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  const getStatusBadge = () => {
    const status = voucher.status as VoucherStatusEnum;
    const config = getVoucherStatusConfig(status);
    const Icon = config.icon;

    return (
      <Badge className={`h-8 border ${config.className} flex items-center gap-1.5 w-fit`}>
        <div className={`w-2 h-2 rounded-full ${config.dotColor}`} />
        <Icon className="h-3 w-3" />
        <span className="text-xs font-medium">{config.label}</span>
      </Badge>
    );
  };

  const usagePercent = Math.round(((voucher?.usedCount || 0) / voucher?.maxUses) * 100);

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          setIsOpen(false);
        }
      }}
    >
      <DialogContent className="[&>button]:hidden">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4 p-1">
            <div className="flex items-start gap-3 min-w-0 flex-1">
              <div className="shrink-0 mt-0.5">
                <Ticket className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <DialogTitle className="text-lg font-semibold text-foreground mb-1 break-all">
                  {voucher.code}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
                  {getVoucherTypeLabel(voucher.type)}
                </DialogDescription>
              </div>
            </div>
            <div className="shrink-0">{getStatusBadge()}</div>
          </div>
        </DialogHeader>
        <Card className="w-full border-none shadow-none py-0 bg-transparent">
          <CardContent className="space-y-4 p-0">
            {/* Giá trị voucher */}
            <div className="text-center p-4 bg-primary/5 rounded-lg">
              <Gift className="h-5 w-5 text-primary mx-auto mb-1" />
              <div className="text-2xl font-bold text-primary">{formatNumber(voucher.value)}</div>
              <p className="text-xs text-muted-foreground">Giá trị giảm giá</p>
            </div>

            {/* Thời gian */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-blue-500" />
                <div>
                  <p className="text-muted-foreground">Bắt đầu</p>
                  <p className="font-medium">{formatDate(voucher.startDate)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-red-500" />
                <div>
                  <p className="text-muted-foreground">Kết thúc</p>
                  <p className="font-medium">{formatDate(voucher.endDate)}</p>
                </div>
              </div>
            </div>

            {/* Điều kiện */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-green-500" />
                  <span className="text-muted-foreground">Đã sử dụng</span>
                </div>
                <span className="font-medium">
                  {voucher.usedCount || 0} / {voucher.maxUses} lần
                </span>
              </div>

              <div className="w-full bg-muted rounded-full h-1.5">
                <div
                  className="bg-primary h-1.5 rounded-full transition-all"
                  style={{ width: `${Math.min(usagePercent, 100)}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-purple-500" />
                  <div>
                    <p className="text-muted-foreground">Mỗi người</p>
                    <p className="font-medium">{voucher.usePerUser} lần</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4 text-orange-500" />
                  <div>
                    <p className="text-muted-foreground">Đơn tối thiểu</p>
                    <p className="font-medium">{formatNumber(voucher.minOrderValue)}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
}

