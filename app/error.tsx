"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

import PageContainer from "@/components/app-shell/page-container";
import { Button } from "@/components/ui/button";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const isDev = process.env.NODE_ENV !== "production";

  return (
    <PageContainer>
      <div className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-8 py-16 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-full border border-destructive/30 bg-destructive/10 p-6 text-destructive">
            <AlertTriangle className="h-10 w-10" />
          </div>
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-widest text-destructive">
              Đã xảy ra lỗi
            </p>
            <h1 className="text-3xl font-semibold">Có gì đó không ổn</h1>
            <p className="text-muted-foreground">
              Chúng tôi rất xin lỗi vì sự cố này. Bạn có thể thử tải lại trang hoặc
              quay về trang chính để tiếp tục làm việc.
            </p>
            {error?.digest && (
              <p className="text-xs text-muted-foreground/80">
                Mã lỗi: {error.digest}
              </p>
            )}
          </div>
        </div>

        {isDev && (
          <div className="w-full max-w-3xl rounded-xl border border-muted-foreground/20 bg-muted/20 p-6 text-left">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
              Chi tiết lỗi (chỉ hiển thị trong DEVELOPMENT)
            </div>
            <pre className="max-h-64 overflow-auto rounded-lg bg-black/80 p-4 text-xs text-green-200">
              {error.stack || error.message}
            </pre>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button onClick={() => reset()} className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Thử lại
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">Về trang chủ</Link>
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}

