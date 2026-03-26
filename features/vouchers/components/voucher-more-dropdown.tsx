'use client';
import AlertRemoveVoucherDialog from '@/features/vouchers/components/alert-remove-voucher-dialog';
import DetailVoucherDialog from '@/features/vouchers/components/detail-voucher-dialog';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { EllipsisVertical, ExternalLink, Trash } from 'lucide-react';
import { useState } from 'react';

interface VoucherMoreDropdownProps {
  voucherId: number;
}

export default function VoucherMoreDropdown({ voucherId }: VoucherMoreDropdownProps) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className={`hover:bg-transparent`} variant="ghost">
            <EllipsisVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[160px]">
          <DropdownMenuItem onClick={() => setIsDetailDialogOpen(true)} className="cursor-pointer">
            <ExternalLink className="mr-2 h-4 w-4" />
            <span>Xem chi tiết</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer text-red-600 hover:!text-red-700 "
            onClick={() => setIsDeleteDialogOpen(true)}
          >
            <Trash className="mr-2 h-4 w-4 text-red-500" />
            <span>Xóa</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertRemoveVoucherDialog
        voucherId={voucherId}
        isOpen={isDeleteDialogOpen}
        setIsOpen={setIsDeleteDialogOpen}
      />
      {isDetailDialogOpen && (
        <DetailVoucherDialog
          voucherId={voucherId}
          isOpen={isDetailDialogOpen}
          setIsOpen={setIsDetailDialogOpen}
        />
      )}
    </>
  );
}

