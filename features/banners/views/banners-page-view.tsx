'use client';

import BannerTable from '@/features/banners/components/banner-table';
import { IBanner } from '@/types/banner.type';
import { IPaginationRes } from '@/types/global.type';

interface BannersPageViewProps {
  bannersWithPagination: IPaginationRes<IBanner>;
}

export default function BannersPageView({ bannersWithPagination }: BannersPageViewProps) {
  return (
    <BannerTable data={bannersWithPagination.data} pagination={bannersWithPagination.pagination} />
  );
}
