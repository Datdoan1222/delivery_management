'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { UploadCloud, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { DialogPreview } from '@/components/shared/upload/dialog-preview';

interface ImageDropzoneProps {
  defaultUrl?: string;
  onUpload?: (file?: File) => Promise<string> | string;
  aspect?: 'square' | 'landscape' | 'circle';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  alt?: string;
  className?: string;
  helperText?: string;
}

const SIZE_MAP = {
  sm: 'w-28 h-28',
  md: 'w-40 h-40',
  lg: 'w-56 h-56',
  xl: 'w-72 h-72',
} satisfies Record<NonNullable<ImageDropzoneProps['size']>, string>;

const LANDSCAPE_SIZE_MAP = {
  sm: 'w-44 h-28',
  md: 'w-60 h-36',
  lg: 'w-80 h-48',
  xl: 'w-[28rem] h-64',
} satisfies Record<NonNullable<ImageDropzoneProps['size']>, string>;

function ImageDropzone({
  defaultUrl,
  onUpload,
  aspect = 'square',
  size = 'lg',
  alt = 'Ảnh xem trước',
  className,
  helperText,
}: ImageDropzoneProps) {
  const [preview, setPreview] = useState<string | undefined>(defaultUrl);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    setPreview(defaultUrl);
  }, [defaultUrl]);

  const dropzone = useDropzone({
    accept: { 'image/*': [] },
    maxFiles: 1,
    noClick: true,
    onDrop: async (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (!file) return;

      const localPreview = URL.createObjectURL(file);
      setPreview(localPreview);
      setIsUploading(true);

      try {
        if (onUpload) {
          const uploadedUrl = await onUpload(file);
          if (uploadedUrl) {
            setPreview(uploadedUrl);
          }
        }
      } finally {
        setIsUploading(false);
      }
    },
  });

  const { getInputProps, getRootProps, isDragActive, open } = dropzone;

  const containerClasses = useMemo(() => {
    if (aspect === 'circle') {
      return cn('rounded-full', SIZE_MAP[size]);
    }

    if (aspect === 'landscape') {
      return cn('rounded-xl', LANDSCAPE_SIZE_MAP[size]);
    }

    return cn('rounded-xl', SIZE_MAP[size]);
  }, [aspect, size]);

  return (
    <div className="space-y-3">
      <div
        {...getRootProps()}
        className={cn(
          'group relative flex cursor-pointer flex-col overflow-hidden border border-dashed border-border/70 bg-muted/30 text-sm transition-colors duration-200',
          aspect === 'circle' && 'rounded-full',
          isDragActive ? 'border-primary bg-primary/10' : 'hover:border-border/90',
          containerClasses,
          className,
        )}
      >
        <input {...getInputProps()} />

        {preview ? (
          <>
            <Image
              src={preview}
              alt={alt}
              fill
              sizes="100vw"
              loading="lazy"
              priority={false}
              // unoptimized={preview.startsWith('blob:') || preview.startsWith('data:')}
              className={cn(
                'object-cover transition-transform duration-300 group-hover:scale-[1.02]',
                aspect === 'circle' && 'rounded-full',
              )}
            />

            <div
              className={cn(
                'absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-medium text-white shadow-lg backdrop-blur-md transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100',
                aspect === 'circle' &&
                  'inset-0 flex items-center justify-center border-none bg-transparent px-0 py-0',
              )}
            >
              {aspect !== 'circle' ? (
                <>
                  <span className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-white/80">
                    <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    {isUploading ? 'Đang tải ảnh...' : 'Xem trước'}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-8 rounded-full bg-white/10 px-3 text-[11px] font-semibold text-white hover:bg-white/20"
                      onClick={(event) => {
                        event.stopPropagation();
                        open();
                      }}
                    >
                      Đổi ảnh
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20"
                      onClick={(event) => {
                        event.stopPropagation();
                        setPreview(undefined);
                        void onUpload?.(undefined);
                      }}
                    >
                      <X className="h-4 w-4" />
                      <span className="sr-only">Xóa ảnh</span>
                    </Button>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center gap-2 rounded-full bg-black/45 px-3 py-1.5">
                  <DialogPreview
                    preview={preview}
                    alt={alt}
                    triggerVariant="ghost"
                    triggerSize="icon"
                    triggerClassName="h-7 w-7 rounded-full bg-white/15 text-white hover:bg-white/25"
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 rounded-full bg-white/15 text-white hover:bg-white/25"
                    onClick={(event) => {
                      event.stopPropagation();
                      setPreview(undefined);
                      void onUpload?.(undefined);
                    }}
                  >
                    <X className="h-3.5 w-3.5" />
                    <span className="sr-only">Xóa ảnh</span>
                  </Button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div
            role="button"
            tabIndex={0}
            onClick={(event) => {
              event.preventDefault();
              open();
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                open();
              }
            }}
            className="flex h-full w-full flex-1 flex-col items-center justify-center gap-3 px-4 text-center"
          >
            <span
              className={cn(
                'flex h-12 w-12 items-center justify-center rounded-full border border-border/60 bg-background text-muted-foreground shadow-sm transition-colors',
                isDragActive && 'border-primary bg-primary/10 text-primary',
              )}
            >
              <UploadCloud className="h-5 w-5" />
            </span>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
               Tải hoặc kéo thả ảnh
              </p>
            </div>
   
          </div>
        )}
      </div>

      {helperText ? <p className="text-xs text-muted-foreground">{helperText}</p> : null}
    </div>
  );
}

export { ImageDropzone };
