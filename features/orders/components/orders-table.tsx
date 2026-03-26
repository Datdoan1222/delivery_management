'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { FileText } from 'lucide-react';
import { Route } from 'next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';

import { DataTablePagination } from '@/components/shared/data-display/pagination';
import { cn } from '@/lib/utils';
import { IMetaResType } from '@/types/global.type';

interface OrdersTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  pagination: IMetaResType;
  isPending: boolean;
  startTransition: (callback: () => void) => void;
}

export function OrdersTable<TData, TValue>({
  columns,
  data,
  pagination,
  startTransition,
  isPending,
}: OrdersTableProps<TData, TValue>) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();


  const table = useReactTable<TData>({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: pagination.totalPages,
    state: {
      pagination: {
        pageIndex: Math.max(pagination.currentPage - 1, 0),
        pageSize: pagination.limit,
      },
    },
    onPaginationChange: () => {},
  });

  const handlePageSizeChange = (newSize: number) => {
    table.setPageSize(newSize);
    const params = new URLSearchParams(searchParams);
    params.set('limit', String(newSize));
    params.set('page', '1');
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}` as Route<`${string}?${string}`>, {
        scroll: false,
      });
    });
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > pagination.totalPages) return;
    table.setPageIndex(page - 1);
    const params = new URLSearchParams(searchParams);
    params.set('page', String(page));
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}` as Route<`${string}?${string}`>, {
        scroll: false,
      });
    });
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <div
          className={cn(
            'overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-opacity',
            isPending && 'pointer-events-none opacity-50',
          )}
          aria-busy={isPending}
          aria-live="polite"
        >
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow
                  key={headerGroup.id}
                  className="border-b border-border bg-muted/40 hover:bg-muted/40"
                >
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && 'selected'}
                    className="border-b border-border transition-colors duration-150 hover:bg-muted/50"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="px-6 py-4">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <EmptyState columns={columns} />
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <DataTablePagination
        table={table}
        totalRecords={pagination.totalRecords}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  );
}

interface EmptyStateProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
}
const EmptyState = <TData, TValue>({ columns }: EmptyStateProps<TData, TValue>) => {
  return (
    <TableRow>
      <TableCell colSpan={columns.length} className="h-48 text-center">
        <div className="flex flex-col items-center justify-center gap-3 text-muted-foreground">
          <div className="rounded-lg bg-muted/50 p-4">
            <FileText className="h-8 w-8 text-muted-foreground/50" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Chưa có đơn hàng nào</p>
            <p className="text-xs text-muted-foreground">Không có đơn hàng nào được tìm thấy</p>
          </div>
        </div>
      </TableCell>
    </TableRow>
  );
};
