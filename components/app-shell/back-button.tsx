'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

export function BackButton() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };
  return (
    <Button
      onClick={handleBack}
      variant="ghost"
      size="sm"
      className="flex items-center gap-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100"
    >
      <ArrowLeft className="h-4 w-4" />
      <span>Quay lại</span>
    </Button>
  );
}