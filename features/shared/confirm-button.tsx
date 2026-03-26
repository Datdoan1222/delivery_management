"use client";

import { useState } from "react";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { AlertCircle, Trash2, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ConfirmButtonProps {
  onConfirm: () => void | Promise<void>;
  itemName?: string;
  title?: string;
  description?: string;
  className?: string;
  // Button customization
  icon?: LucideIcon;
  buttonVariant?: "ghost" | "outline" | "destructive" | "default";
  buttonSize?: "sm" | "default" | "lg" | "icon";
  // Popover customization
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: "default" | "destructive";
  confirmIcon?: LucideIcon;
  placement?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  disabled?: boolean;
}

export function ConfirmButton({
  onConfirm,
  itemName,
  title,
  description,
  className,
  icon: Icon = Trash2,
  buttonVariant = "ghost",
  buttonSize = "sm",
  confirmText = "Xác nhận",
  cancelText = "Hủy",
  confirmVariant = "destructive",
  confirmIcon: ConfirmIcon = AlertCircle,
  placement = "top",
  align = "end",
  disabled = false,
}: ConfirmButtonProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleConfirm = () => {
    startTransition(async () => {
      await onConfirm();
      setOpen(false);
    });
  };

  const defaultTitle = title || "Xác nhận?";
  const defaultDescription =
    description ||
    (itemName
      ? `"${itemName}" sẽ bị xóa vĩnh viễn và không thể khôi phục.`
      : "Hành động này không thể hoàn tác.");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={buttonVariant}
          size={buttonSize}
          disabled={disabled || isPending}
          className={cn(
            buttonVariant === "ghost" && "h-8 w-8 p-0 text-muted-foreground",
            buttonVariant === "ghost" &&
              "hover:text-destructive hover:bg-destructive/10",
            buttonVariant === "ghost" &&
              "dark:hover:text-destructive dark:hover:bg-destructive/20",
            "transition-all duration-200",
            buttonVariant === "ghost" &&
              "focus-visible:ring-2 focus-visible:ring-destructive/50",
            className
          )}
        >
          <Icon className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-80 p-0 shadow-lg border-border/50"
        align={align}
        side={placement}
        sideOffset={12}
      >
        <div className="p-5 space-y-4">
          <div className="flex gap-3">
            <div className="shrink-0 mt-0.5">
              <div
                className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center",
                  confirmVariant === "destructive"
                    ? "bg-destructive/10 dark:bg-destructive/20"
                    : "bg-primary/10 dark:bg-primary/20"
                )}
              >
                <ConfirmIcon
                  className={cn(
                    "h-5 w-5",
                    confirmVariant === "destructive"
                      ? "text-destructive"
                      : "text-primary"
                  )}
                />
              </div>
            </div>
            <div className="flex-1 space-y-1.5">
              <h3 className="text-sm font-semibold leading-5 text-foreground">
                {defaultTitle}
              </h3>
              <p className="text-xs text-muted-foreground leading-4">
                {defaultDescription}
              </p>
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
              disabled={isPending}
              className="h-8 px-4 text-xs font-medium hover:bg-muted/50"
            >
              {cancelText}
            </Button>
            <Button
              size="sm"
              onClick={handleConfirm}
              disabled={isPending}
              variant={confirmVariant}
              className="h-8 px-4 text-xs font-medium shadow-sm hover:shadow-md transition-shadow"
            >
              {isPending ? "Đang xử lý..." : confirmText}
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

