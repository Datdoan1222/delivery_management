'use client';

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { IconChartBar, IconSettings, IconShoppingCart } from '@tabler/icons-react';
import { BadgeDollarSign, Ticket, User, Users } from 'lucide-react';
import type { Route } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense, use } from 'react';

interface NavMainItem<T extends string> {
  title: string;
  url: T[];
  icon: any;
  isBadge?: boolean;
  isBadgeTransaction?: boolean;
}

const navMainItems: NavMainItem<Route>[] = [
  {
    title: 'Quản lý đơn hàng',
    url: ['/orders'],
    icon: IconShoppingCart,
  },
  {
    title: 'Quản lý tài khoản',
    url: ['/users', '/stores', '/drivers', '/managers'],
    icon: User,
  },
  {
    title: 'Xét duyệt yêu cầu',
    url: ['/store-requests'],
    isBadge: true,
    icon: Users,
  },
  {
    title: 'Thống kê',
    url: ['/analytics', '/analytics/drivers', '/analytics/stores'],
    icon: IconChartBar,
  },
  {
    title: 'Quản lý ưu đãi',
    url: ['/vouchers', '/vouchers/stores'],
    icon: Ticket,
  },
  {
    title: 'Quản lý nạp rút',
    url: ['/transactions'],
    icon: BadgeDollarSign,
    isBadgeTransaction: true,
  },
  {
    title: 'Cài đặt',
    url: ['/settings', '/notifications', '/banners', '/delivery-regions'],
    icon: IconSettings,
  },
];

interface NavMainProps {
  countsPromise: Promise<[number, number]>;
}

function BadgeCount({ count, isActive }: { count: number; isActive: boolean }) {
  return (
    <SidebarMenuBadge
      className={cn('h-7 px-2 text-xs font-medium peer-hover/menu-button:text-primary', {
        'peer-data-[active=true]/menu-button:text-white': isActive,
      })}
    >
      {count > 0 ? count : '0'}
    </SidebarMenuBadge>
  );
}

function BadgeCountSkeleton() {
  return (
    <SidebarMenuBadge className="h-7 px-2 text-xs font-medium">
      <Skeleton className="h-4 w-4 rounded" />
    </SidebarMenuBadge>
  );
}

function StoreRequestBadge({
  countsPromise,
  isActive,
}: {
  countsPromise: Promise<[number, number]>;
  isActive: boolean;
}) {
  const [storeRequestCount] = use(countsPromise);
  return <BadgeCount count={storeRequestCount} isActive={isActive} />;
}

function TransactionRequestBadge({
  countsPromise,
  isActive,
}: {
  countsPromise: Promise<[number, number]>;
  isActive: boolean;
}) {
  const [, transactionRequestCount] = use(countsPromise);
  return <BadgeCount count={transactionRequestCount} isActive={isActive} />;
}

export function NavMain({ countsPromise }: NavMainProps) {
  const pathname = usePathname();

  const isActive = (urls: string[]) => {
    return urls.some((url) => {
      return pathname.startsWith(url);
    });
  };
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {navMainItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                className="h-10 data-[active=true]:bg-primary data-[active=true]:text-primary-foreground hover:text-primary  min-w-8 data-[active=true]:duration-200 data-[active=true]:ease-linear"
                isActive={isActive(item.url)}
                tooltip={item.title}
              >
                {item.icon && <item.icon />}
                <Link href={item.url[0]}>
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
              {item.isBadge && (
                <Suspense fallback={<BadgeCountSkeleton />}>
                  <StoreRequestBadge countsPromise={countsPromise} isActive={isActive(item.url)} />
                </Suspense>
              )}
              {item.isBadgeTransaction && (
                <Suspense fallback={<BadgeCountSkeleton />}>
                  <TransactionRequestBadge
                    countsPromise={countsPromise}
                    isActive={isActive(item.url)}
                  />
                </Suspense>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
