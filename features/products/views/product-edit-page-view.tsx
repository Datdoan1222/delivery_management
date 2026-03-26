import Link from 'next/link';

import ProductEditForm from '@/features/products/components/product-edit-form';
import { PageHeader } from '@/components/layout/page-header';
import { Button } from '@/components/ui/button';
import { getImageUrl } from '@/lib/code-utils';
import { Category } from '@/types/category';
import { Product } from '@/types/product';
import { StoreMenu } from '@/types/store-menus';

interface ProductEditPageViewProps {
  product: Product;
  categories: Category[];
  storeMenus: StoreMenu[];
  storeId: number;
}

export default function ProductEditPageView({
  product,
  categories,
  storeMenus,
  storeId,
}: ProductEditPageViewProps) {
  const imageUrl = getImageUrl(product.image ?? null);
  const metadataItems = [
    {
      label: 'Mã sản phẩm',
      value: `#${product.id}`,
    },
    product.storeMenuName
      ? {
          label: 'Thuộc menu',
          value: product.storeMenuName,
        }
      : null,
    {
      label: 'Ảnh sản phẩm',
      value: imageUrl ? 'Đã có' : 'Chưa có',
    },
  ].filter(Boolean) as Array<{ label: string; value: string }>;

  return (
    <div className="relative min-h-[calc(100vh-8rem)] ">
      <div className="flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <PageHeader
          title="Chỉnh sửa sản phẩm"
          description="Cập nhật thông tin chi tiết của sản phẩm và quản lý trạng thái hiển thị."
          metadata={
            <div className="flex flex-wrap gap-2">
              {metadataItems.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-muted/40 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground/90"
                >
                  <span className="text-muted-foreground/70">{item.label}</span>
                  <span className="text-foreground">{item.value}</span>
                </span>
              ))}
            </div>
          }
          actions={
            <Button asChild variant="outline">
              <Link href={`/stores/${storeId}/products`}>Quay lại danh sách</Link>
            </Button>
          }
        />

        <ProductEditForm
          key={product.id}
          product={product}
          categories={categories}
          storeMenus={storeMenus}
          storeId={storeId}
        />
      </div>
    </div>
  );
}
