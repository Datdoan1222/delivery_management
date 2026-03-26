'use client';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';
import { BookOpen, ChevronDown, Home, LucideIcon, Rss } from 'lucide-react';
import { Route } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavigationItem<T extends string = string> = {
  href: T;
  title: string;
  icon: LucideIcon;
};

const navigationMenuItems: NavigationItem<Route>[] = [
  { title: 'Thống kê tổng', href: '/analytics', icon: Home },
  { title: 'Thống kê cửa hàng', href: '/analytics/stores', icon: Rss },
  { title: 'Thống kê nhân viên', href: '/analytics/drivers', icon: BookOpen },
];

export default function AnalyticNavigationMenu() {
  const pathname = usePathname();

  // Check if current path matches the href
  const isActive = (href: string) => {
    const currentPath = pathname.replace(/\/$/, '');
    const targetPath = href.replace(/\/$/, '');
    return currentPath === targetPath;
  };

  return (
    <>
      <div className="md:hidden w-full">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-between gap-2 rounded-lg bg-background"
            >
              <span className="flex items-center gap-2 text-sm">
                {(() => {
                  const activeItem =
                    navigationMenuItems.find((item) => isActive(item.href)) ??
                    navigationMenuItems[0];
                  const ActiveIcon = activeItem.icon;
                  return (
                    <>
                      <ActiveIcon className="h-4 w-4" />
                      <span className="capitalize">{activeItem.title}</span>
                    </>
                  );
                })()}
              </span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            {navigationMenuItems.map(({ title, href, icon: Icon }) => (
              <DropdownMenuItem key={title} asChild>
                <Link
                  href={href}
                  className={cn(
                    'flex items-center gap-3 px-2 py-2 text-sm font-medium cursor-pointer rounded-md',
                    isActive(href)
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:bg-muted',
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="capitalize">{title}</span>
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Desktop Navigation */}
      <NavigationMenu className="hidden md:flex w-full max-w-full justify-start">
        <NavigationMenuList className="gap-1 flex-wrap rounded-xl bg-muted/40 p-1">
          {navigationMenuItems.map(({ title, href, icon: Icon }) => (
            <NavigationMenuItem key={title}>
              <NavigationMenuLink
                className={cn(
                  'flex flex-row h-9 items-center justify-center rounded-lg px-3 lg:px-4 text-xs lg:text-sm font-medium transition-colors',
                  isActive(href)
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-background/70',
                )}
                asChild
                active={isActive(href)}
              >
                <Link href={href} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  <span className="hidden lg:inline whitespace-nowrap capitalize">{title}</span>
                  <span className="lg:hidden capitalize">{title.replace(/^Thống kê\s+/i, '')}</span>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </>
  );
}
