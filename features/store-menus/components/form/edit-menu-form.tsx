import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { FolderTree, Save } from 'lucide-react';
import { useEffect, useState, useTransition } from 'react';

import {
  batchUpdateStoreMenus,
  getStoreMenus,
  type StoreMenuBatchItem,
} from '@/actions/store-menus';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import useSWR from 'swr';
import SortableStoreMenuItem, { EditableMenuItem } from '../sortable-store-menu-item';

interface EditMenuFormProps {
  storeId: number;
  onClose: () => void;
}

export default function EditMenuForm({ storeId, onClose }: EditMenuFormProps) {
  const [isPending, startTransition] = useTransition();
  const {
    data: storeMenus,
    isLoading,
    mutate,
  } = useSWR(['store-menus', storeId], () => getStoreMenus(storeId));
  const [localMenus, setLocalMenus] = useState<EditableMenuItem[]>([]);
  const [nextTempId, setNextTempId] = useState(-1);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setLocalMenus((items) => {
      const oldIndex = items.findIndex((item) => item.id === active.id);
      const newIndex = items.findIndex((item) => item.id === over.id);
      return arrayMove(items, oldIndex, newIndex).map((item, index) => ({
        ...item,
        index,
      }));
    });
  };

  //--------------------------------------------------------
  // Sync local menus with store menus
  //--------------------------------------------------------
  useEffect(() => {
    if (storeMenus) {
      const normalized = [...storeMenus]
        .sort((a, b) => (a.index ?? 0) - (b.index ?? 0))
        .map((menu, index) => ({ ...menu, index, isNew: false }));
      startTransition(() => {
        setLocalMenus(normalized);
      });
    }
  }, [startTransition, storeMenus]);
  //--------------------------------------------------------

  const handleNameChange = (id: number, value: string) => {
    setLocalMenus((items) =>
      items.map((item) => (item.id === id ? { ...item, name: value } : item)),
    );
  };

  const handleAddMenu = () => {
    setLocalMenus((items) => {
      const newItem: EditableMenuItem = {
        id: nextTempId,
        name: '',
        storeId,
        index: 0,
        isNew: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const withNewOnTop = [newItem, ...items];

      return withNewOnTop.map((item, index) => ({
        ...item,
        index,
      }));
    });
    setNextTempId((prev) => prev - 1);
  };

  const handleRemoveMenu = (id: number) => {
    setLocalMenus((items) => items.filter((item) => item.id !== id));
  };

  const handleSave = () => {
    startTransition(async () => {
      try {
        const originalMenus = storeMenus ?? [];
        const originalById = new Map(originalMenus.map((menu) => [menu.id, menu]));
        const currentExisting = localMenus.filter((menu) => !menu.isNew);

        const items: StoreMenuBatchItem[] = [];

        // Xác định các menu bị xoá (có trong original nhưng không còn trong local).
        const currentExistingIds = new Set(currentExisting.map((menu) => menu.id));
        for (const original of originalMenus) {
          if (!currentExistingIds.has(original.id)) {
            items.push({
              action: 'delete',
              id: original.id,
            });
          }
        }

        // Tạo các menu mới (tạm thời chỉ gửi tên, backend sẽ tự xử lý index).
        for (const menu of localMenus) {
          if (menu.isNew && menu.name.trim()) {
            items.push({
              action: 'create',
              name: menu.name.trim(),
            });
          }
        }

        // Cập nhật tên cho các menu đã tồn tại nếu có thay đổi.
        for (const menu of currentExisting) {
          const original = originalById.get(menu.id);
          if (original && original.name !== menu.name.trim()) {
            items.push({
              action: 'update',
              id: menu.id,
              name: menu.name.trim(),
            });
          }
        }

        // Cập nhật thứ tự cho các menu đã tồn tại (không bị xoá).
        const sortedExisting = localMenus.filter(
          (menu) => !menu.isNew && currentExistingIds.has(menu.id),
        );
        sortedExisting.forEach((menu, index) => {
          items.push({
            action: 'sort',
            id: menu.id,
            index,
          });
        });

        const result = await batchUpdateStoreMenus(storeId, items);
        if (!result.status) {
          toast.error(result.message ?? 'Cập nhật danh mục thất bại');
          return;
        }

        toast.success('Cập nhật danh mục thành công');
        void mutate();
      } catch (error) {
        console.error('Failed to update store menus', error);
        toast.error('Cập nhật danh mục thất bại');
      }
    });
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl space-y-6 sm:max-w-xl md:max-w-2xl">
        <DialogHeader className="space-y-2">
          <DialogTitle className="flex items-center gap-2 text-lg md:text-xl">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <FolderTree className="h-4 w-4 text-primary" />
            </span>
            <span className="font-bold capitalize">Sắp xếp danh mục</span>
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Kéo thả để thay đổi thứ tự hiển thị các danh mục trong ứng dụng. Thứ tự mới sẽ được lưu
            lại sau khi bạn bấm{' '}
            <span className="font-semibold text-foreground">“Lưu thay đổi”</span>.
          </DialogDescription>
        </DialogHeader>
        <Separator />
        {isLoading ? (
          <div className="grid gap-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-12 animate-pulse rounded-lg border border-dashed border-border/60 bg-muted/40"
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-muted-foreground">
                  Danh sách danh mục
                </span>
                <span className="text-xs text-muted-foreground">
                  Tổng cộng{' '}
                  <span className="font-semibold text-foreground">
                    {localMenus.length.toLocaleString('vi-VN')}
                  </span>{' '}
                  danh mục
                </span>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleAddMenu}
                disabled={isPending}
              >
                Thêm danh mục
              </Button>
            </div>
            <ScrollArea className="h-[420px] rounded-lg border border-dashed border-border/60 bg-muted/10 p-3">
              {localMenus.length === 0 ? (
                <div className="flex h-32 flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
                  <FolderTree className="h-5 w-5" />
                  <div>
                    <p className="font-medium text-foreground">Chưa có danh mục nào</p>
                    <p className="text-xs text-muted-foreground">
                      Thêm danh mục mới trong phần cấu hình để bắt đầu sắp xếp.
                    </p>
                  </div>
                </div>
              ) : (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                  modifiers={[restrictToVerticalAxis]}
                >
                  <SortableContext
                    items={localMenus.map((menu) => menu.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="grid gap-2 pr-1">
                      {localMenus?.map((menu) => (
                        <SortableStoreMenuItem
                          key={menu.id}
                          menu={menu}
                          onNameChange={(value) => handleNameChange(menu.id, value)}
                          onRemove={() => handleRemoveMenu(menu.id)}
                          disableRemove={menu.deletedAt != null}
                        />
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              )}
            </ScrollArea>
          </div>
        )}

        <DialogFooter className="flex items-center justify-end gap-2">
          <Button variant="ghost" type="button" onClick={onClose} disabled={isPending}>
            Hủy
          </Button>
          <Button type="button" onClick={handleSave} disabled={isPending || isLoading}>
            <Save className="mr-2 h-4 w-4" /> Lưu thay đổi
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
