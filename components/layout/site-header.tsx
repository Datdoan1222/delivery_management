'use client';

import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';

const items = [
  {
    title: 'Quản lý đơn hàng',
    description: 'Theo dõi và quản lý đơn hàng hiệu quả',
    paths: ['/orders'],
  },
  {
    title: 'Quản lý tài khoản',
    description: 'Theo dõi và quản lý người dùng',
    paths: ['/users', '/stores', '/drivers', '/managers'],
  },
  {
    title: 'Thống kê',
    description: 'Xem các báo cáo và thống kê',
    paths: ['/analytics', '/analytics/drivers', '/analytics/stores'],
  },
  {
    title: 'Quản lý ưu đãi',
    description: 'Tạo và quản lý voucher ưu đãi',
    paths: ['/vouchers', '/vouchers/stores'],
  },
  {
    title: 'Quản lý nạp rút',
    description: 'Theo dõi và quản lý các yêu cầu nạp rút điểm',
    paths: ['/transactions'],
  },
  {
    title: 'Xét duyệt yêu cầu',
    description: 'Quản lý các yêu cầu mở cửa hàng',
    paths: ['/store-requests'],
  },
  {
    title: 'Cài đặt hệ thống',
    description: 'Cấu hình và quản lý cài đặt hệ thống',
    paths: ['/settings'],
  },
  {
    title: 'Biến động số dư',
    description: 'Theo dõi biến động số dư',
    paths: ['/balance-changes'],
  },
  {
    title: 'Quản lý banner',
    description: 'Tạo và quản lý banner quảng cáo',
    paths: ['/banners'],
  },
  {
    title: 'Thông báo',
    description: 'Quản lý thông báo hệ thống',
    paths: ['/notifications'],
  },
  {
    title: 'Thiết lập phí giao hàng khu vực',
    description: 'Cấu hình phí giao hàng theo khu vực cụ thể',
    paths: ['/delivery-regions'],
  },
];

export default function SiteHeader() {
  const pathname = usePathname();

  const selectedItem = items.find((item) => item.paths.some((path) => pathname.startsWith(path)));

  return (
    <header className="sticky top-0 z-50 flex h-20 items-center justify-between px-6 backdrop-blur-sm lg:px-8">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <Separator orientation="vertical" className="h-6 bg-slate-300" />
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            {selectedItem?.title || '-'}
          </h1>
          <p className="text-xs text-slate-500 font-medium">{selectedItem?.description || '-'}</p>
        </div>
      </div>
    </header>
  );
}
