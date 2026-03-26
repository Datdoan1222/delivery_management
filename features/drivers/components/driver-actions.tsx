import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import UpdateDriverForm from '@/features/drivers/components/form/update-driver-form';
import LockDriverStatusDropdown from '@/features/drivers/components/lock-driver-status-dropdown';
import { RoleEnum } from '@/lib/enums/role';
import { actionButtonVariants } from '@/lib/utils';
import { IProfile } from '@/types/auth';
import { Driver } from '@/types/driver.type';
import { Eye, History, Lock, Minus, MoreHorizontal, Plus, Trash } from 'lucide-react';
import { useState } from 'react';
import ChargePasswordForm from './form/charge-password-form';

import DriverTransactionDrawer from '@/features/drivers/components/driver-transaction-drawer';
import { IArea } from '@/types/area';
import AddPointDriverModal from './dialog/add-point-driver-modal';
import DeleteDriverDialog from './dialog/delete-driver-dialog';
import SubtractPointDriverModal from './dialog/subtract-point-driver-modal';

interface DriverActionsProps {
  driver: Driver;
  profile: IProfile;
  areas: IArea[];
}

export default function DriverActions({ driver, profile, areas }: DriverActionsProps) {
  const isManagement = profile?.role === RoleEnum.MANAGEMENT;

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isChargePasswordDialogOpen, setIsChargePasswordDialogOpen] = useState(false);
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);
  const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false);
  const [isAddPointDialogOpen, setIsAddPointDialogOpen] = useState(false);
  const [isSubtractPointDialogOpen, setIsSubtractPointDialogOpen] = useState(false);

  return (
    <>
      <TooltipProvider>
        <div className="flex items-center justify-end gap-2">
          <LockDriverStatusDropdown status={driver.status} driverId={driver.id} />

          {isManagement && (
            <>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={() => setIsAddPointDialogOpen(true)}
                    size="sm"
                    variant="outline"
                    className={actionButtonVariants({ state: 'success' })}
                  >
                    <Plus className="h-3.5 w-3.5 mr-1" />
                    <span>Nạp</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Nạp điểm cho tài xế</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={() => setIsSubtractPointDialogOpen(true)}
                    size="sm"
                    variant="outline"
                    className={actionButtonVariants({ state: 'danger' })}
                  >
                    <Minus className="h-3.5 w-3.5 mr-1" />
                    <span>Rút</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Rút điểm từ tài xế</p>
                </TooltipContent>
              </Tooltip>
            </>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => setIsUpdateDialogOpen(true)}
                className="cursor-pointer"
              >
                <Eye className="h-4 w-4" />
                Xem chi tiết
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setIsHistoryDialogOpen(true)}
                className="cursor-pointer"
              >
                <History className={'h-4 w-4'} />
                Lịch sử nạp/rút điểm
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setIsChargePasswordDialogOpen(true)}
                className="cursor-pointer"
              >
                <Lock className="h-4 w-4" />
                Đổi mật khẩu
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => setIsDeleteDialogOpen(true)}
                className="cursor-pointer text-destructive hover:!text-destructive"
              >
                <Trash className=" h-4 w-4 text-destructive" />
                Xóa
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </TooltipProvider>

      {/* Dialog */}
      {isDeleteDialogOpen && (
        <DeleteDriverDialog
          driverId={driver.id}
          isOpen={isDeleteDialogOpen}
          setIsOpen={setIsDeleteDialogOpen}
        />
      )}
      {isChargePasswordDialogOpen && (
        <ChargePasswordForm
          driverId={driver.id}
          isOpen={isChargePasswordDialogOpen}
          setIsOpen={setIsChargePasswordDialogOpen}
        />
      )}
      {isUpdateDialogOpen && (
        <UpdateDriverForm
          driverId={driver.id}
          isOpen={isUpdateDialogOpen}
          setIsOpen={setIsUpdateDialogOpen}
          areas={areas}
          profile={profile}
        />
      )}
      {isHistoryDialogOpen && (
        <DriverTransactionDrawer
          driverId={driver.id}
          isOpen={isHistoryDialogOpen}
          setIsOpen={setIsHistoryDialogOpen}
        />
      )}
      {isAddPointDialogOpen && (
        <AddPointDriverModal
          driverId={driver.id}
          isOpen={isAddPointDialogOpen}
          setIsOpen={setIsAddPointDialogOpen}
        />
      )}
      {isSubtractPointDialogOpen && (
        <SubtractPointDriverModal
          driverId={driver.id}
          isOpen={isSubtractPointDialogOpen}
          setIsOpen={setIsSubtractPointDialogOpen}
        />
      )}
    </>
  );
}
