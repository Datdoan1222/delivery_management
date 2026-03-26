'use client';

import { AspectRatio } from '@/components/ui/aspect-ratio';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { Upload } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useMemo } from 'react';
import { type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import Dropzone from 'react-dropzone';

interface NotificationImageDropzoneProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  description?: string;
  disabled?: boolean;
}

export function NotificationImageDropzone<TFieldValues extends FieldValues>({
  control,
  name,
  label = 'Hình ảnh thông báo',
  description = 'Hiển thị tốt nhất với tỷ lệ 1:1. Hỗ trợ PNG, JPG, JPEG, GIF (tối đa 5MB).',
  disabled = false,
}: NotificationImageDropzoneProps<TFieldValues>) {
  const formatBytes = (bytes: number) => {
    if (!Number.isFinite(bytes)) return '';
    if (bytes === 0) return '0 B';
    const units = ['B', 'KB', 'MB'];
    const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return `${(bytes / 1024 ** index).toFixed(1)} ${units[index]}`;
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-3">
          <FormLabel className="flex items-center gap-2 text-sm font-semibold">
            <Upload className="h-4 w-4 text-primary" />
            {label}
          </FormLabel>
          <FormControl>
            <div className="space-y-3">
              <Dropzone
                disabled={disabled}
                maxFiles={1}
                multiple={false}
                accept={{
                  'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
                }}
                maxSize={5 * 1024 * 1024}
                onDrop={(acceptedFiles) => {
                  if (acceptedFiles.length > 0) {
                    field.onChange(acceptedFiles[0]);
                  }
                }}
              >
                {({ getRootProps, getInputProps, isDragActive }) => (
                  <div
                    {...getRootProps()}
                    className={cn(
                      'rounded-2xl border border-dashed bg-muted/30 p-4 transition lg:p-5',
                      isDragActive
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/70',
                      disabled && 'cursor-not-allowed opacity-70',
                    )}
                  >
                    <input {...getInputProps()} />
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                      <div className="flex flex-1 items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background text-muted-foreground shadow-sm">
                          <Upload className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-semibold text-foreground">
                            {isDragActive ? 'Thả ảnh vào đây' : 'Kéo & thả ảnh vào khu vực này'}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Hoặc nhấp để chọn từ thư viện của bạn
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                        {['PNG', 'JPG', 'JPEG', 'GIF', 'WEBP'].map((ext) => (
                          <span key={ext} className="rounded-full bg-background px-2 py-0.5">
                            {ext}
                          </span>
                        ))}
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                          ≤ 5MB
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </Dropzone>

              {field.value && (
                <PreviewCard
                  value={field.value}
                  onClear={() => field.onChange(undefined)}
                  disabled={disabled}
                  formatBytes={formatBytes}
                />
              )}
            </div>
          </FormControl>
          <p className="text-xs text-muted-foreground">{description}</p>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function PreviewCard({
  value,
  onClear,
  disabled,
  formatBytes,
}: {
  value: string | File;
  onClear: () => void;
  disabled: boolean;
  formatBytes: (bytes: number) => string;
}) {
  const previewUrl = useMemo(() => {
    if (!value) return null;
    if (typeof value === 'string') return value;
    return URL.createObjectURL(value);
  }, [value]);

  useEffect(() => {
    if (value instanceof File && previewUrl) {
      return () => URL.revokeObjectURL(previewUrl);
    }
  }, [value, previewUrl]);

  const fileName = value instanceof File ? value.name : undefined;
  const fileSize = value instanceof File ? formatBytes(value.size) : undefined;

  return (
    <div className="mx-auto max-w-sm">
      <div className="relative">
        <AspectRatio ratio={1} className="overflow-hidden rounded-2xl border border-border/70 shadow-sm">
          {previewUrl && (
            <Image
              src={previewUrl}
              alt={fileName ?? 'Notification preview'}
              fill
              className="object-cover"
              unoptimized
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-between text-xs font-medium text-white">
            <span className="truncate pr-4">{fileName ?? 'Ảnh đã tải lên'}</span>
            {fileSize && <span>{fileSize}</span>}
          </div>
          <button
            type="button"
            className="absolute top-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white transition hover:bg-black/80"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onClear();
            }}
            disabled={disabled}
          >
            Xóa
          </button>
        </AspectRatio>
      </div>
    </div>
  );
}

