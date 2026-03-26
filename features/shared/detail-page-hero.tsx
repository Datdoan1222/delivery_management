import { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface DetailPageHeroProps {
  title: string;
  description?: string;
  onBack?: () => void;
  backLabel?: string;
  backButtonLabel?: string;
  className?: string;
  overlayClassName?: string;
  actions?: ReactNode;
  children?: ReactNode;
}

export function DetailPageHero({
  title,
  description,
  onBack,
  backLabel = 'Quay lại',
  backButtonLabel,
  className,
  overlayClassName,
  actions,
  children,
}: DetailPageHeroProps) {
  const showBackButton = typeof onBack === 'function';
  const resolvedBackLabel = backButtonLabel ?? backLabel;

  return (
    <div
      className={cn(
        'relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-primary/70 to-primary/40 p-8 text-white shadow-xl',
        className,
      )}
    >
      <div className={cn('absolute inset-0 bg-black/10', overlayClassName)}></div>
      <div className="relative z-10">
        {(showBackButton || actions) && (
          <div className="mb-4 flex items-center gap-4">
            {showBackButton && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="flex items-center gap-2 text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                {resolvedBackLabel}
              </Button>
            )}
            {showBackButton && <div className="h-6 w-px bg-white/30" />}
            {actions}
          </div>
        )}
        <div>
          <h1 className="mb-2 text-balance text-3xl font-bold">{title}</h1>
          {description && (
            <p className="text-lg leading-relaxed text-blue-100">{description}</p>
          )}
          {children}
        </div>
      </div>
      <div className="absolute -top-4 -right-4 h-32 w-32 rounded-full bg-white/10 blur-xl"></div>
      <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-white/5 blur-2xl"></div>
    </div>
  );
}


