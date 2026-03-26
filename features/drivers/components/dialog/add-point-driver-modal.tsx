import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { TransactionTypeEnum } from '@/types/manager.type';
import ChangePointDriverForm from '../form/change-point-driver-form';

interface AddPointDriverModalProps {
  driverId: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function AddPointDriverModal({
  driverId,
  isOpen,
  setIsOpen,
}: AddPointDriverModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nạp điểm</DialogTitle>
          <DialogDescription>Điểm sẽ trực tiếp cộng thẳng vào ví của nhân viên giao hàng</DialogDescription>
        </DialogHeader>
        <ChangePointDriverForm
          setIsOpen={setIsOpen}
          driverId={driverId}
          type={TransactionTypeEnum.DEPOSIT}
        />
      </DialogContent>
    </Dialog>
  );
}
