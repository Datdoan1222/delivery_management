import { Skeleton } from "@/components/ui/skeleton";

export default function StoresFilterSkeleton() {
    return (
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
        {/* Area combobox skeleton (vị trí bên trái khi là ADMIN) */}
        <Skeleton className="h-10 w-full max-w-xs rounded-md md:max-w-sm" />
  
        {/* Nhóm search */}
        <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:gap-4">
          <Skeleton className="h-10 w-full max-w-md rounded-md" />
          {/* Hiện chưa có nút tạo cửa hàng trong filter nên để trống */}
          <div className="ml-auto h-10 w-24 rounded-md bg-transparent md:w-32" />
        </div>
      </div>
    );
  }
  