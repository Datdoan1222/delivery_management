"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useDebounce } from "use-debounce";
import { Search, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export interface UniversalSearchProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Called whenever the debounced search value changes */
  onSearch?: (value: string) => void;
  /** Allow clearing the current value with a button */
  allowClear?: boolean;
  /** Custom class for the underlying input */
  inputClassName?: string;
}

export function UniversalSearch({
  className,
  placeholder = "Tìm kiếm...",
  allowClear = true,
  onSearch,
  defaultValue,
  inputClassName,
  ...inputProps
}: UniversalSearchProps) {
  

  const handleClear = useCallback(() => {
    onSearch?.("");
  }, [onSearch]);

  return (
    <div className={cn("flex items-center", className)}>
      <Input
        {...inputProps}
        defaultValue={defaultValue}
        placeholder={placeholder}
        onChange={(event) => onSearch?.(event.target.value)}
        className={cn(
          "w-full min-w-[260px] rounded-r-none focus-visible:ring-transparent",
          inputClassName
        )}
      />
      <Button
        type="button"
        className="rounded-l-none"
        variant="default"
        onClick={allowClear && defaultValue ? handleClear : undefined}
      >
        {allowClear && defaultValue ? <X strokeWidth={3} /> : <Search strokeWidth={3} />}
      </Button>
    </div>
  );
}

