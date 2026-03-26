'use client';

import React, { useCallback, useState } from 'react';
import { FileIcon, ImportIcon, Settings, UploadIcon, XIcon } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { importProductExcel } from '@/app/(authenticated)/settings/actions';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import CardBackgroundDecoration from '@/features/settings/components/shared/card-background-decoration';

const truncateText = (string: string, n: number) => {
  return string?.length > n ? `${string?.slice(0, n)}...` : string;
};

export default function ImportExcelProductCard() {
  const [file, setFile] = useState<File | null>(null);

  const { mutate: importProduct } = useMutation({
    mutationFn: importProductExcel,
    onSuccess: () => {
      setFile(null);
      toast.success('Nhập sản phẩm từ Excel thành công');
    },
    onError: () => {
      toast.error('Nhập sản phẩm từ Excel thất bại');
    },
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file && file.name.endsWith('.xlsx')) {
      setFile(file);
    } else {
      toast.error('Vui lòng chọn tệp .xlsx hợp lệ');
    }
  }, []);

  const { getRootProps, getInputProps, open } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    },
    noClick: true,
    noKeyboard: true,
  });

  const handleRemoveFile = () => {
    setFile(null);
  };

  return (
    <Card className="w-full group border-none transition-all duration-300 h-fit overflow-hidden relative">

      <CardHeader className="relative z-10">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-br from-primary to-primary/80 text-white rounded-xl">
            <ImportIcon className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold uppercase">Nhập sản phẩm từ Excel</CardTitle>
            <CardDescription className="font-medium">
              Tải lên tệp `.xlsx` để thêm sản phẩm hàng loạt vào hệ thống
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 space-y-3">
        <Alert className="bg-primary/10 dark:bg-primary/15 text-primary dark:text-primary/80 border border-primary/20 dark:border-primary/30">
          <AlertDescription className="text-xs">
            Hãy đảm bảo sử dụng đúng mẫu Excel trước khi tải lên để tránh lỗi dữ liệu.
          </AlertDescription>
        </Alert>

        <div
          {...getRootProps()}
          className="rounded-xl border border-dashed border-border/60 bg-secondary/30 p-6 text-center transition hover:border-border hover:bg-secondary/40 dark:border-white/10"
        >
          <input {...getInputProps()} />

          {!file ? (
            <div className="flex flex-col items-center gap-3">
              <UploadIcon className="h-10 w-10 text-muted-foreground/70" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  Kéo và thả tệp Excel vào đây
                </p>
                <p className="text-xs text-muted-foreground">
                  Hoặc sử dụng nút bên dưới để chọn tệp (.xlsx)
                </p>
              </div>
              <Button onClick={open} size="sm" variant="outline">
                Chọn tệp
              </Button>
            </div>
          ) : (
            <div className="flex w-full flex-col gap-3 rounded-lg border border-border bg-background/80 p-4 text-left sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <FileIcon className="h-5 w-5" />
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    {truncateText(file.name, 32)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleRemoveFile}
                  className="h-8 w-8 p-0"
                >
                  <XIcon className="h-4 w-4 text-muted-foreground" />
                </Button>
                <Button size="sm" variant="outline" onClick={open} className="h-8">
                  Thay đổi
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="relative z-10 flex justify-end">
        <Button
          onClick={() => {
            if (file) {
              const formData = new FormData();
              formData.append('file', file);
              importProduct(formData);
            }
          }}
          disabled={!file}
          className="group/btn relative overflow-hidden bg-linear-to-br from-primary to-primary/80 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Settings className="mr-2 h-4 w-4" />
          {file ? 'Nhập sản phẩm' : 'Chọn tệp để nhập'}
        </Button>
      </CardFooter>
    </Card>
  );
}
