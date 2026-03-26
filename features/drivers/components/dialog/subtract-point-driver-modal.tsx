import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { TransactionTypeEnum } from '@/types/manager.type';
import ChangePointDriverForm from '../form/change-point-driver-form';

interface SubtractPointDriverModalProps {
  driverId: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function SubtractPointDriverModal({
  driverId,
  isOpen,
  setIsOpen,
}: SubtractPointDriverModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rút điểm</DialogTitle>
          <DialogDescription>Điểm sẽ trực tiếp trừ vào ví của nhân viên giao hàng</DialogDescription>
        </DialogHeader>
        <ChangePointDriverForm
          setIsOpen={setIsOpen}
          driverId={+driverId}
          type={TransactionTypeEnum.WITHDRAW}
        />
      </DialogContent>
    </Dialog>
  );
}
