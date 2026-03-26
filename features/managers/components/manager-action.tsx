import UpdateLocationForm from '@/features/managers/components/form/update-location-form';
import UpdateManagerForm from '@/features/managers/components/form/update-manager-form';
import DepositPointManagerForm from '@/features/managers/components/form/deposit-point-manager-form';
import WithdrawPointManagerForm from '@/features/managers/components/withdraw-point-manager-form';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {  IManager } from '@/types/manager.type';
import { MapPin, MoreHorizontal, Pencil } from 'lucide-react';
import { useState } from 'react';
import { IArea } from '@/types/area';

interface ManagerActionProps {
  manager: IManager;
}

export default function ManagerAction({ manager }: ManagerActionProps) {
  const [isUpdateLocationOpen, setIsUpdateLocationOpen] = useState(false);
  const [isUpdateInfoOpen, setIsUpdateInfoOpen] = useState(false);
  return (
    <>
      <TooltipProvider>
        <div className="flex items-center justify-end gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <DepositPointManagerForm managerId={manager.id} />
            </TooltipTrigger>
            <TooltipContent>
              <p>Nạp điểm cho khu vực</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <WithdrawPointManagerForm managerId={manager.id} />
            </TooltipTrigger>
            <TooltipContent>
              <p>Rút điểm từ khu vực</p>
            </TooltipContent>
          </Tooltip>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => setIsUpdateLocationOpen(true)}
                className="cursor-pointer"
              >
                <MapPin className="h-4 w-4" />
                Tọa độ
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setIsUpdateInfoOpen(true)}
                className="cursor-pointer"
              >
                <Pencil className="h-4 w-4" />
                Chỉnh sửa
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </TooltipProvider>
      {isUpdateLocationOpen && (
        <UpdateLocationForm
          areaId={manager.areaId}
          isOpen={isUpdateLocationOpen}
          setIsOpen={setIsUpdateLocationOpen}
        />
      )}
      {isUpdateInfoOpen && (
        <UpdateManagerForm
          isOpen={isUpdateInfoOpen}
          setIsOpen={setIsUpdateInfoOpen}
          manager={manager}
        />
      )}
    </>
  );
}
