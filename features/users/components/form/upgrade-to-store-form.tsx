'use client';

import { convertUserToStoreFunctionAction } from '@/actions/users';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { RoleEnum } from '@/lib/enums/role';
import { IProfile } from '@/types/auth';
import { IUser } from '@/types/user';
import { AlertTriangle, ArrowUpCircle, Loader2Icon, Store } from 'lucide-react';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';

interface UpgradeToStoreFormProps {
  myUser: IUser;
  profile: IProfile;
}

export function UpgradeToStoreForm({ myUser: user, profile }: UpgradeToStoreFormProps) {
  const [open, setOpen] = useState(false);

  const [isPending, startTransition] = useTransition();

  const convertUserToStore = async () => {
    startTransition(async () => {
      const response = await convertUserToStoreFunctionAction({
        userId: user.id,
        areaId: profile?.areaId,
      });
      if (response.status) {
        toast.success(response.message);
        setOpen(false);
      } else {
        toast.error(response.message);
      }
    });
  };

  // Don't show button if user is already a shop
  if (user.stores.length > 0) {
    return (
      <Badge variant="default" className="bg-primary text-primary-foreground py-1 px-2">
        <Store className="h-3 w-3" />
        Cửa hàng
      </Badge>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Badge variant="secondary" className="text-muted-foreground py-1 px-2">
        Khách hàng
      </Badge>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            disabled={profile.role === RoleEnum.ADMIN}
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-muted-foreground hover:text-primary"
            title="Nâng cấp lên cửa hàng"
          >
            <ArrowUpCircle className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="font-bold capitalize">Chuyển đổi thành cửa hàng</DialogTitle>
            <DialogDescription className="mt-1">
              Vui lòng xác nhận để nâng cấp tài khoản này thành tài khoản cửa hàng.
            </DialogDescription>
          </DialogHeader>
          <Alert className="border-amber-500/50 text-amber-500 dark:border-amber-500 [&>svg]:text-amber-500 bg-amber-500/10">
            <AlertTriangle className="h-4 w-4" />
            <div className="ml-2">
              <AlertDescription className="text-amber-600 dark:text-amber-400 font-medium mb-2">
                Hệ thống sẽ tạo cửa hàng sau:
              </AlertDescription>
              <ul className="list-disc list-inside text-sm text-amber-600 dark:text-amber-400 space-y-1">
                <li>
                  <span className="font-semibold">{user.fullName}</span>
                  {user.area?.name && (
                    <span className="font-normal"> - Khu vực: {user.area.name}</span>
                  )}
                </li>
              </ul>
              <AlertDescription className="text-amber-600 dark:text-amber-400 text-xs mt-2 italic">
                * Hành động này không thể hoàn tác.
              </AlertDescription>
            </div>
          </Alert>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Hủy bỏ
            </Button>
            <Button
              disabled={isPending}
              onClick={convertUserToStore}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isPending && <Loader2Icon className="w-4 h-4 mr-2 animate-spin" />}
              Xác nhận nâng cấp
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
