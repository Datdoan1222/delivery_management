'use client';

import { useTransition } from 'react';

import { DataTablePagination } from '@/components/shared/data-display/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { IMetaResType } from '@/types/global.type';
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { FileText } from 'lucide-react';
import { Route } from 'next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface ProductsTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  pagination: IMetaResType;
  data: TData[];
  isLoading?: boolean;
}

export function ProductsTable<TData, TValue>({
  columns,
  pagination,
  data,
  isLoading = false,
}: ProductsTableProps<TData, TValue>) {
  const { replace } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const table = useReactTable({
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
      replace(`${pathname}?${params.toString()}` as Route<`${string}?${string}`>, {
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
      replace(`${pathname}?${params.toString()}` as Route<`${string}?${string}`>, {
        scroll: false,
      });
    });
  };

  const showLoading = isPending || isLoading;

  return (
    <div className="w-full space-y-4">
      <div className="relative">
        <div
          className={cn(
            'overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-opacity',
            showLoading && 'pointer-events-none opacity-50',
          )}
          aria-busy={showLoading}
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
                        className=" px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground"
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
                      className="cursor-pointer border-b border-border transition-colors duration-150 hover:bg-muted/50"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} className="px-6 py-4">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-48 text-center">
                      <div className="flex flex-col items-center justify-center gap-3 text-muted-foreground">
                        <div className="rounded-lg bg-muted/50 p-4">
                          <FileText className="h-8 w-8 text-muted-foreground/50" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            Không có thông báo nào
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Hãy tạo một thông báo mới để bắt đầu
                          </p>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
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
