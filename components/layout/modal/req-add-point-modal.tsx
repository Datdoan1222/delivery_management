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
import { Plus } from 'lucide-react';
import { useState } from 'react';

interface ReqAddPointModalProps {
  profile: IProfile;
}

export default function ReqAddPointModal({ profile }: ReqAddPointModalProps) {
  const { state } = useSidebar();

  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className={'w-full'}>
          <Plus className="h-4 w-4" />
          <span className={state === 'collapsed' ? 'hidden' : ''}>Nạp điểm</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Yêu cầu nạp điểm</DialogTitle>
          <DialogDescription>
            Yều cầu nạp điểm sẽ được gửi đến quản trị viên để xử lý
          </DialogDescription>
        </DialogHeader>
        <ReqPointManagerForm
          setOpen={setOpen}
          profile={profile}
          method={TransactionTypeEnum.DEPOSIT}
        />
      </DialogContent>
    </Dialog>
  );
}
