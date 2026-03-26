import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { actionButtonVariants } from '@/lib/utils';
import { IUser } from '@/types/user';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import DepositCoinForUserForm from './form/deposit-coin-for-user-form';
import LockUserStatusDropdown from './lock-user-status-dropdown';

interface UserActionProps {
  myUser: IUser;
}

export default function UserAction({ myUser }: UserActionProps) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  return (
    <>
      <TooltipProvider>
        <div className="flex items-center justify-end gap-2">
          <LockUserStatusDropdown isLocked={myUser.isLocked} userId={myUser.id} />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setIsAddOpen(true)}
                size="sm"
                variant="outline"
                className={actionButtonVariants({ state: 'success' })}
              >
                <Plus className="h-3.5 w-3.5 mr-1" />
                <span>Nạp</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Nạp xu cho người dùng</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
      {isAddOpen && (
        <DepositCoinForUserForm userId={myUser.id} isOpen={isAddOpen} setIsOpen={setIsAddOpen} />
      )}
    </>
  );
}
