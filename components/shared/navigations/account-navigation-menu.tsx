'use client';
import { getProfile } from '@/actions/auth';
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
import { RoleEnum } from '@/lib/enums/role';
import { ChevronDown, Globe, Store, Truck, Users } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { use } from 'react';

// Constants for navigation items
const NAVIGATION_ITEMS = [
  {
    title: 'Quản lý người dùng',
    href: '/users',
    icon: Users,
    requiredRole: [RoleEnum.ADMIN, RoleEnum.MANAGEMENT],
  },
  {
    title: 'Quản lý cửa hàng',
    href: '/stores',
    icon: Store,
    requiredRole: [RoleEnum.ADMIN, RoleEnum.MANAGEMENT],
  },
  {
    title: 'Quản lý nhân viên',
    href: '/drivers',
    icon: Truck,
    requiredRole: [RoleEnum.ADMIN, RoleEnum.MANAGEMENT],
  },
  {
    title: 'Quản lý khu vực',
    href: '/managers',
    icon: Globe,
    requiredRole: [RoleEnum.ADMIN],
  },
] as const;

// Memoize the navigation items based on user role
const getFilteredNavigationItems = (role?: RoleEnum) => {
  return NAVIGATION_ITEMS.filter((item) => {
    if (!role) return false;
    return (item.requiredRole as unknown as RoleEnum[]).includes(role);
  });
};

type AccountNavigationMenuProps = {
  profilePromise: ReturnType<typeof getProfile>;
};
export default function AccountNavigationMenu({ profilePromise }: AccountNavigationMenuProps) {
  const profile = use(profilePromise);
  const pathname = usePathname();
  const filteredItems = getFilteredNavigationItems(profile?.role);

  // Check if current path matches the href
  const isActive = (href: string) => {
    const currentPath = pathname.replace(/\/$/, '');
    const targetPath = href.replace(/\/$/, '');
    return currentPath === targetPath;
  };

  return (
    <>
      {/* Mobile Navigation */}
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
                    filteredItems.find((item) => isActive(item.href)) ?? filteredItems[0];
                  if (!activeItem) return <span>Menu</span>;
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
            {filteredItems.map(({ title, href, icon: Icon }) => (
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
                  <span className='capitalize'>{title}</span>
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Desktop Navigation */}
      <NavigationMenu className="hidden md:flex w-full max-w-full justify-start">
        <NavigationMenuList className="gap-1 flex-wrap rounded-xl bg-muted/40 p-1">
          {filteredItems.map(({ title, href, icon: Icon }) => (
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
                  <span className="lg:hidden capitalize">{title.replace(/^Quản lý\s+/i, '')}</span>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </>
  );
}
