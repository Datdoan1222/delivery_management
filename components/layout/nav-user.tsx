'use client';

import { logout } from '@/actions/auth';
import ReqAddPointModal from '@/components/layout/modal/req-add-point-modal';
import ReqSubtractPointModal from '@/components/layout/modal/req-subtract-point-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SidebarMenu, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar';
import { formatNumber, getRoleLabel } from '@/lib/code-utils';
import { cn } from '@/lib/utils';
import { IProfile } from '@/types/auth';
import { RoleEnum } from '@/lib/enums/role';
import { ArrowRight, CreditCard, Loader2, LogOut, MapPin, Star, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { use, useMemo, useTransition } from 'react';

interface NavUserProps {
  profilePromise: Promise<IProfile>;
}

export function NavUser({ profilePromise }: NavUserProps) {
  const profile = use(profilePromise);
  const { state } = useSidebar();
  const router = useRouter();
  const [isLoggingOut, startTransition] = useTransition();

  const areaLabel = useMemo(() => {
    switch (profile?.role) {
      case RoleEnum.ADMIN:
        return 'Toàn khu vực';
      case RoleEnum.MANAGEMENT:
        return profile?.area?.parent && profile?.area?.name
          ? `Khu vực ${profile.area.parent} - ${profile.area.name}`
          : 'Khu vực không xác định';
      default:
        return 'Khu vực không xác định';
    }
  }, [profile?.role, profile?.area?.name, profile?.area?.parent]);

  const handleLogout = () => {
    startTransition(async () => {
      await logout();
    });
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <div
          className={cn(
            'flex flex-col gap-2 p-3 text-xs text-muted-foreground transition-all duration-200',
            'dark:text-muted-foreground',
            { hidden: state === 'collapsed' },
          )}
        >
          <div className="flex items-center gap-2">
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground"
            >
              {getRoleLabel(profile?.role)}
            </Badge>
          </div>

          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3 text-muted-foreground/60 dark:text-muted-foreground/70 shrink-0" />
            <span className="truncate">{areaLabel}</span>
          </div>

          {profile?.role === RoleEnum.MANAGEMENT && (
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 text-yellow-500 dark:text-yellow-400 fill-current shrink-0" />
              <span className="font-medium text-foreground dark:text-foreground">
                {formatNumber(profile?.area?.point ?? 0)} điểm
              </span>
            </div>
          )}
        </div>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <div className="flex flex-col gap-2 pt-0">
          <div
            className={cn('grid grid-cols-2 gap-2', {
              'grid-cols-1': state === 'collapsed',
            })}
          >
            {profile?.role === RoleEnum.MANAGEMENT && (
              <>
                <ReqAddPointModal profile={profile} />
                <ReqSubtractPointModal profile={profile} />
              </>
            )}
          </div>

          <Button
            onClick={() => router.push('/balance-changes')}
            className={cn(
              'relative overflow-hidden text-xs font-medium transition-all duration-300 group',
              'shadow-md hover:shadow-lg',
              'border-0 cursor-pointer',
            )}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            <span className={cn('truncate', state === 'collapsed' && 'hidden')}>
              Biến động số dư
            </span>
            <ArrowRight className={cn(
              'h-3.5 w-3.5 transition-transform duration-300',
              'group-hover:translate-x-1',
              state === 'collapsed' && 'hidden'
            )} />
          </Button>

          <Button
            variant="outline"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className={cn(
              'text-xs text-red-600 transition-colors hover:text-red-700 disabled:opacity-50',
              'dark:text-red-400 dark:hover:text-red-300 dark:border-red-400/20',
              'hover:bg-red-50 dark:hover:bg-red-400/10 cursor-pointer',
            )}
          >
            {isLoggingOut ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <LogOut className="h-3 w-3" />
            )}
            <span className={cn('truncate', state === 'collapsed' && 'hidden')}>
              {isLoggingOut ? 'Đang xuất...' : 'Đăng xuất'}
            </span>
          </Button>
        </div>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
