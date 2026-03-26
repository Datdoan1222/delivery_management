'use client';

import { DataTablePagination } from '@/components/shared/data-display/pagination';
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

import { cn } from '@/lib/utils';
import { IMetaResType } from '@/types/global.type';
import { parseAsInteger, useQueryState } from 'nuqs';

interface UsersTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  pagination: IMetaResType;
  data: TData[];
  isPending: boolean;
  startTransition: (callback: () => void) => void;
}

export function UsersTable<TData, TValue>({
  columns,
  pagination,
  data,
  isPending,
  startTransition,
}: UsersTableProps<TData, TValue>) {
  const [, setLimit] = useQueryState(
    'limit',
    parseAsInteger.withDefault(10).withOptions({ shallow: false, startTransition }),
  );
  const [, setPage] = useQueryState(
    'page',
    parseAsInteger.withDefault(1).withOptions({ shallow: false, startTransition }),
  );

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
    setLimit(newSize);
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > pagination.totalPages) return;
    setPage(page);
  };

  return (
    <div className="w-full space-y-4">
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
                      <TableCell key={cell.id} className="px-6 py-4 text-sm text-foreground">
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
            <p className="text-sm font-semibold text-foreground">Không tìm thấy người dùng</p>
            <p className="text-xs text-muted-foreground">
              Hãy tạo người dùng mới hoặc điều chỉnh bộ lọc.
            </p>
          </div>
        </div>
      </TableCell>
    </TableRow>
  );
};
