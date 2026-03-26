import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { IMetaResType } from '@/types/global.type';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from '@radix-ui/react-icons';
import { Route } from 'next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface DataTDataTablePaginationProps {
  pagination: IMetaResType;
}

export function DataTablePagination(props: DataTDataTablePaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const handlePageSizeChange = (value: string) => {
    const newSize = Number(value);
    if (!isNaN(newSize)) {
      const params = new URLSearchParams(searchParams.toString());
      params.set('limit', String(newSize));
      params.set('page', '1'); // Reset to first page when changing page size
      router.replace(`${pathname}?${params.toString()}` as Route<`${string}?${string}`>, {
        scroll: false,
      });
    }
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > props.pagination.totalPages) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(page));
    router.replace(`${pathname}?${params.toString()}` as Route<`${string}?${string}`>, {
      scroll: false,
    });
  };

  return (
    <div
      className="flex items-center justify-end overflow-clip px-2"
      style={{ overflowClipMargin: 1 }}
    >
      <div className="flex items-center sm:space-x-6 lg:space-x-8">
        <div className="flex items-center space-x-2">
          <p className="hidden text-sm font-medium sm:block">
            Số hàng mỗi trang:
          </p>
          <Select value={`${props.pagination.limit}`} onValueChange={handlePageSizeChange}>
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue placeholder={`${props.pagination.limit}`} />
            </SelectTrigger>
            <SelectContent side="top">
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex w-[100px] items-center justify-center text-sm font-medium">
          Trang{' '}
          {props.pagination.currentPage}{' '}/{' '}{props.pagination.totalPages}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => handlePageChange(1)}
            disabled={!props.pagination.previousPage}
          >
            <span className="sr-only">Go to first page</span>
            <DoubleArrowLeftIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => handlePageChange(props.pagination.currentPage - 1)}
            disabled={!props.pagination.previousPage}
          >
            <span className="sr-only">Go to previous page</span>
            <ChevronLeftIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => handlePageChange(props.pagination.currentPage + 1)}
            disabled={!props.pagination.nextPage}
          >
            <span className="sr-only">Go to next page</span>
            <ChevronRightIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => handlePageChange(props.pagination.totalPages)}
            disabled={!props.pagination.nextPage}
          >
            <span className="sr-only">Go to last page</span>
            <DoubleArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
