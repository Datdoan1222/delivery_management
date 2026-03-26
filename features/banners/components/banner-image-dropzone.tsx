'use client';

import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Button } from '@/components/ui/button';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { Upload, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useMemo } from 'react';
import { Control, FieldPath, FieldValues } from 'react-hook-form';
import Dropzone from 'react-dropzone';

interface BannerImageDropzoneProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  description?: string;
  disabled?: boolean;
}

export function BannerImageDropzone<TFieldValues extends FieldValues>({
  control,
  name,
  label = 'Hình ảnh banner',
  description = 'Sử dụng hình ảnh 16:9 để hiển thị đẹp nhất.',
  disabled = false,
}: BannerImageDropzoneProps<TFieldValues>) {
  const formatBytes = (bytes: number) => {
    if (!Number.isFinite(bytes)) return '';
    if (bytes === 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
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
                onDrop={(acceptedFiles) => {
                  if (acceptedFiles.length > 0) {
                    field.onChange(acceptedFiles[0]);
                  }
                }}
                accept={{
                  'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
                }}
                multiple={false}
                maxFiles={1}
                maxSize={10 * 1024 * 1024}
              >
                {({ getRootProps, getInputProps, isDragActive }) => (
                  <div
                    {...getRootProps()}
                    className={cn(
                      'rounded-xl border-2 border-dashed p-6 text-center transition',
                      isDragActive
                        ? 'border-primary bg-primary/5'
                        : 'border-border/60 hover:border-primary/60',
                      disabled && 'cursor-not-allowed opacity-70',
                    )}
                  >
                    <input {...getInputProps()} />
                    <Upload className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      {isDragActive ? 'Thả tệp vào đây để tải' : 'Kéo thả hoặc nhấp để chọn ảnh'}
                    </p>
                    <p className="text-xs text-muted-foreground">Hỗ trợ PNG, JPG, GIF. Tối đa 5MB.</p>
                  </div>
                )}
              </Dropzone>

              {field.value && (
                <PreviewCard value={field.value} onClear={() => field.onChange(undefined)} disabled={disabled} formatBytes={formatBytes} />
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
    <div className="rounded-xl border border-border/60 bg-card/60 shadow-sm">
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-t-xl bg-muted">
        {previewUrl && (
          <Image
            src={previewUrl}
            alt={fileName ?? 'Banner preview'}
            fill
            className="object-cover"
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        )}
      </AspectRatio>
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">
            {fileName ?? 'Ảnh đã tải lên'}
          </p>
          {fileSize && <p className="text-xs text-muted-foreground">{fileSize}</p>}
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onClear}
          disabled={disabled}
          className="text-destructive hover:text-destructive"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Xóa ảnh</span>
        </Button>
      </div>
    </div>
  );
}

