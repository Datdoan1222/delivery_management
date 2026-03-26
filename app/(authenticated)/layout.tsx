import { Header } from '@/components/app-shell/header';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { SearchHeader } from '@/components/shared/forms/search-header';
import { ModeToggle } from '@/components/app-shell/theme-toggle';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { SocketProvider } from '@/context/socket-context';
import { cn } from '@/lib/utils';
import React from 'react';

export default async function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  return (
    <SocketProvider>
      <SidebarProvider
      style={
        {
          '--sidebar-width': 'calc(var(--spacing) * 62)',
          '--header-height': 'calc(var(--spacing) * 12)',
        } as React.CSSProperties
      }
      >
        <AppSidebar variant="sidebar" />
        <SidebarInset
        className={cn(
          // If layout is fixed, set the height
          // to 100svh to prevent overflow
          'has-[[data-layout=fixed]]:h-svh',

          // If layout is fixed and sidebar is inset,
          // set the height to 100svh - 1rem (total margins) to prevent overflow
          // 'peer-data-[variant=inset]:has-[[data-layout=fixed]]:h-[calc(100svh-1rem)]',
          // 'peer-data-[variant=inset]:has-[[data-layout=fixed]]:h-[calc(100svh-(var(--spacing)*4))]',

          // Set content container, so we can use container queries
          '@container/content',
        )}
        >
          <Header fixed>
            {/* <SearchHeader /> */}
            <div className="ms-auto flex items-center gap-4">
              <ModeToggle />
            </div>
          </Header>
          {children}
        </SidebarInset>
      </SidebarProvider>
    </SocketProvider>
  );
}
