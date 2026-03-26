'use server';

import { api } from '@/lib/api';
import { getImageUrl } from '@/lib/code-utils';
import { ProductSearchParams, type ProductUpdateFormValues } from '@/schemas/product.schema';
import { ApiResponse } from '@/types/api-response';
import { Category } from '@/types/category';
import { IPaginationRes } from '@/types/global.type';
import { Product } from '@/types/product';
import { StoreMenu } from '@/types/store-menus';

export async function getProductsByStoreId(storeId: number, params: ProductSearchParams) {
  return api.getWithParams<IPaginationRes<Product>>(`/api/products`, {
    ...params,
    storeId,
  });
}

export async function toggleProductStatus(
  productId: number,
  isLocked: boolean,
): Promise<ApiResponse<Product>> {
  console.log('toggleProductStatus', productId, isLocked);
  try {
    const productUpdated = await api.patch<Product>(`/api/products/lock/${productId}`, {
      isLocked,
    });
    return {
      status: true,
      message: 'Cập nhật trạng thái sản phẩm thành công',
      data: productUpdated,
    };
  } catch (error) {
    console.error(error);
    return {
      status: false,
      message: 'Cập nhật trạng thái sản phẩm thất bại',
    };
  }
}

export async function getProductDetail(productId: number) {
  return api.get<Product>(`/api/products/${productId}`);
}

export async function getCategories() {
  return api.get<Category[]>(`/api/categories`);
}

export async function getStoreMenusSimple(storeId: number) {
  return api.get<StoreMenu[]>(`/api/store-menus/simple?storeId=${storeId}`);
}

export async function updateProduct(
  productId: number,
  payload: ProductUpdateFormValues,
): Promise<ApiResponse<Product>> {
  console.log('updateProduct', productId, payload);
  if (payload.limitedFlashSaleQuantity === 0) {
    payload.limitedFlashSaleQuantity = undefined;
  }
  try {
    const productUpdated = await api.patch<Product>(`/api/products/update/${productId}`, payload);
    return {
      status: true,
      message: 'Cập nhật sản phẩm thành công',
      data: productUpdated,
    };
  } catch (error) {
    console.error('Failed to update product', error);
    return {
      status: false,
      message: 'Cập nhật sản phẩm không thành công',
    };
  }
}

export async function uploadProductImage(
  productId: number,
  file: File | Blob,
): Promise<ApiResponse<{ imageUrl: string }>> {
  const formData = new FormData();
  formData.append('image', file);

  try {
    const response = await api.patch<Product>(`/api/products/${productId}/image`, formData);

    return {
      status: true,
      message: 'Tải ảnh sản phẩm thành công',
      data: {
        imageUrl: getImageUrl(response.image ?? null),
      },
    };
  } catch (error) {
    console.error('Failed to upload product image', error);
    return {
      status: false,
      message: 'Tải ảnh sản phẩm không thành công',
    };
  }
}
