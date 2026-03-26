import ReqPointManagerForm from '@/components/layout/req-point-manager-form';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useSidebar } from '@/components/ui/sidebar';
import { IProfile } from '@/types/auth';
import { TransactionTypeEnum } from '@/types/manager.type';
import { Minus } from 'lucide-react';
import { useState } from 'react';

interface ReqSubtractPointModalProps {
  profile: IProfile;
}

export default function ReqSubtractPointModal({ profile }: ReqSubtractPointModalProps) {
  const { state } = useSidebar();
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Minus className="h-4 w-4" />
          <span className={state === 'collapsed' ? 'hidden' : ''}> Rút điểm</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Yêu cầu rút điểm</DialogTitle>
          <DialogDescription>
            Yều cầu rút điểm sẽ được gửi đến quản trị viên để xử lý
          </DialogDescription>
        </DialogHeader>
        <ReqPointManagerForm
          setOpen={setOpen}
          profile={profile}
          method={TransactionTypeEnum.WITHDRAW}
        />
      </DialogContent>
    </Dialog>
  );
}
