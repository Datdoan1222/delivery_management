import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import EditMenuForm from '@/features/store-menus/components/form/edit-menu-form';
import { EllipsisVertical, Eye, Menu, Package } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface ActionStoreDropdownProps {
  storeId: number;
}

export default function ActionStoreDropdown({ storeId }: ActionStoreDropdownProps) {
  const [editMenuModalOpen, setEditMenuModalOpen] = useState(false);
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="icon"
            variant="ghost"
            className="h-9 w-9 rounded-lg hover:shadow-sm border border-transparent transition-all duration-200"
          >
            <EllipsisVertical className="h-4 w-4 text-gray-500" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <Link href={`/stores/${storeId}/detail`}>
            <DropdownMenuItem>
              <Eye className="h-4 w-4" />
              Xem chi tiết
            </DropdownMenuItem>
          </Link>
          <Link href={`/stores/${storeId}/products`}>
            <DropdownMenuItem>
              <Package className="h-4 w-4" />
              Sản phẩm
            </DropdownMenuItem>
          </Link>
          <DropdownMenuItem onClick={() => setEditMenuModalOpen(true)}>
            <Menu className="h-4 w-4" />
            Danh mục
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {editMenuModalOpen && (
        <EditMenuForm storeId={storeId} onClose={() => setEditMenuModalOpen(false)} />
      )}
    </>
  );
}
