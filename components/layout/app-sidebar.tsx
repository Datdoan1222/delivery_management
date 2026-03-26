import * as React from 'react';

import { getProfile } from '@/actions/auth';
import { getStoreRequestsCount } from '@/app/(authenticated)/store-requests/action';
import { getTransactionRequestsCount } from '@/app/(authenticated)/transactions/action';
import { NavMain } from '@/components/layout/nav-main';
import { NavMainSkeleton } from '@/components/layout/nav-main-skeleton';
import { NavUser } from '@/components/layout/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { NavUserSkeleton } from './nav-user-skeleton';

export async function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const profilePromise = getProfile();
  const countsPromise = Promise.all([getStoreRequestsCount(), getTransactionRequestsCount()]);

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="#" className="flex items-center justify-center">
              <div className="relative h-[100px] w-[400px] py-8">
                <Image
                  src="/images/logo.png"
                  alt="logo"
                  fill
                  priority
                  sizes="400px"
                  className="rounded-2xl object-contain"
                />
              </div>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <Suspense fallback={<NavMainSkeleton />}>
          <NavMain countsPromise={countsPromise} />
        </Suspense>
      </SidebarContent>
      <SidebarFooter>
        <Suspense fallback={<NavUserSkeleton />}>
          <NavUser profilePromise={profilePromise} />
        </Suspense>
      </SidebarFooter>
    </Sidebar>
  );
}
