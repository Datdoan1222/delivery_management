import { notFound } from 'next/navigation';

import { getCategories, getStoreMenusSimple } from '@/actions/categories';
import ProductEditPageView from '@/features/products/views/product-edit-page-view';
import { getProductDetail } from '@/actions/products';

interface ProductEditPageProps {
  params: Promise<{ storeId: string; productId: string }>;
}

export default async function ProductEditPage(props: ProductEditPageProps) {
  const { storeId: storeIdParam, productId: productIdParam } = await props.params;

  const storeId = Number(storeIdParam);
  const productId = Number(productIdParam);

  if (Number.isNaN(storeId) || Number.isNaN(productId)) {
    notFound();
  }

  const [product, categories, storeMenus] = await Promise.all([
    getProductDetail(productId),
    getCategories(),
    getStoreMenusSimple(storeId),
  ]);

  if (!product || product.storeId !== storeId) {
    notFound();
  }

  return (
    <ProductEditPageView
      product={product}
      categories={categories}
      storeMenus={storeMenus}
      storeId={storeId}
    />
  );
}

