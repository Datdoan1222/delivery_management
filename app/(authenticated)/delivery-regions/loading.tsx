import { Main } from '@/components/app-shell/main';
import { Skeleton } from '@/components/ui/skeleton';

export default function DeliveryRegionsLoading() {
  const rows = Array.from({ length: 8 });
  const headerWidths = ['w-32', 'w-40', 'w-32', 'w-32', 'w-16'];
  const cellWidths: Array<[string, string]> = [
    ['w-32', 'w-24'],
    ['w-44', 'w-32'],
    ['w-32', 'w-24'],
    ['w-36', 'w-28'],
  ];

  return (
    <Main>
      <div className="mb-2 flex flex-col flex-wrap justify-between gap-x-4 space-y-4">
        <div className="space-y-3">
          <Skeleton className="h-5 w-32 rounded-full" />
          <Skeleton className="h-9 w-80 rounded-lg" />
          <Skeleton className="h-4 w-[420px] rounded-full max-w-full" />
        </div>
        <div className="flex w-full justify-between gap-3">
          <Skeleton className="h-10 w-28 rounded-lg" />
          <Skeleton className="h-10 w-40 rounded-lg" />
        </div>
      </div>

      <section className="space-y-4 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-3">
            <Skeleton className="h-10 w-48 rounded-lg" />
            <Skeleton className="h-10 w-40 rounded-lg" />
          </div>
          <Skeleton className="h-10 w-40 rounded-lg" />
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-background shadow-sm">
          <div className="border-b border-border/60 bg-muted/40">
            <div className="grid grid-cols-[1.1fr_1.3fr_1fr_1fr_0.6fr]">
              {headerWidths.map((width, index) => (
                <div key={index} className="px-6 py-4">
                  <Skeleton className={`h-4 rounded-md ${width}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="divide-y divide-border/60">
            {rows.map((_, index) => (
              <div
                key={index}
                className="grid grid-cols-[1.1fr_1.3fr_1fr_1fr_0.6fr] items-center transition-colors duration-150 hover:bg-muted/40"
              >
                {cellWidths.map(([primary, secondary], cellIndex) => (
                  <div key={cellIndex} className="px-6 py-4">
                    <Skeleton className={`h-4 rounded-md ${primary}`} />
                    <Skeleton className={`mt-2 h-3 rounded-md ${secondary}`} />
                  </div>
                ))}
                <div className="px-6 py-4">
                  <div className="flex justify-end">
                    <Skeleton className="h-8 w-20 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Skeleton className="h-5 w-64 rounded-full" />
          <div className="flex flex-wrap items-center gap-3">
            <Skeleton className="h-9 w-32 rounded-lg" />
            <Skeleton className="h-9 w-9 rounded-full" />
            <Skeleton className="h-9 w-9 rounded-full" />
            <Skeleton className="h-9 w-9 rounded-full" />
            <Skeleton className="h-9 w-9 rounded-full" />
          </div>
        </div>
      </section>
    </Main>
  );
}
