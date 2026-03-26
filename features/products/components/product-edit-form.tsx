'use client';

import { format, parseISO } from 'date-fns';
import { AlertCircle, BadgePercent, Image as ImageIcon, Loader2, Package } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMemo, useState, useTransition } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

import { updateProduct, uploadProductImage } from '@/actions/products';
import { ImageDropzone } from '@/components/shared/forms/image-dropzone';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import CategoryItemCombobox from '@/features/products/components/category-item-combobox';
import StoreMenuCombobox from '@/features/products/components/store-menu-combobox';
import { getImageUrl } from '@/lib/code-utils';
import { cn } from '@/lib/utils';
import { productUpdateFormSchema, type ProductUpdateFormValues } from '@/schemas/product.schema';
import { Category } from '@/types/category';
import { Product } from '@/types/product';
import { StoreMenu } from '@/types/store-menus';
import { zodResolver } from '@hookform/resolvers/zod';
import dynamic from 'next/dynamic';

interface ProductEditFormProps {
  product: Product;
  categories: Category[];
  storeMenus: StoreMenu[];
  storeId: number;
  className?: string;
}

const DatePicker = dynamic(
  () => import('@/components/shared/forms/date-picker').then((mod) => mod.default),
  {
    ssr: false,
    loading: () => <div>Loading...</div>,
  },
);

const toFormDateString = (input?: string | Date | null) => {
  if (!input) return undefined;

  const date = typeof input === 'string' ? parseISO(input) : new Date(input);
  if (Number.isNaN(date.getTime())) return undefined;

  return format(date, 'yyyy-MM-dd');
};

export default function ProductEditForm({
  product,
  categories,
  storeMenus,
  storeId,
  className,
}: ProductEditFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const defaultImageUrl = useMemo(() => getImageUrl(product.image ?? null), [product.image]);
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(defaultImageUrl || undefined);

  const form = useForm({
    resolver: zodResolver(productUpdateFormSchema),
    defaultValues: {
      name: product.name ?? '',
      description: product.description ?? '',
      price: product.price ?? 0,
      salePrice: product.salePrice ?? undefined,
      quantity: product.quantity ?? undefined,
      limitedFlashSaleQuantity: product.limitedFlashSaleQuantity ?? undefined,
      categoryItemId: product.categoryItemId ?? undefined,
      storeMenuId: product.storeMenuId ?? undefined,
      startDate: toFormDateString(product.startDate ?? null),
      endDate: toFormDateString(product.endDate ?? null),
      imageFile: undefined,
    },
  });

  const isSubmitting = isPending || form.formState.isSubmitting;
  const salePriceValue = useWatch({
    control: form.control,
    name: 'salePrice',
  });
  const hasSalePrice =
    salePriceValue !== null &&
    salePriceValue !== undefined &&
    typeof salePriceValue === 'number' &&
    !Number.isNaN(salePriceValue) &&
    salePriceValue >= 0;

  const handleImageUpload = async (file?: File) => {
    if (!file) {
      form.setValue('imageFile', undefined, { shouldDirty: true });
      setPreviewUrl(undefined);
      return '';
    }

    const localPreview = URL.createObjectURL(file);
    form.setValue('imageFile', file, { shouldDirty: true });
    setPreviewUrl(localPreview);
    return localPreview;
  };

  const onSubmit = (values: ProductUpdateFormValues) => {
    startTransition(async () => {
      const response = await updateProduct(product.id, values);
      if (response.status) {
        const imageFile = form.getValues('imageFile');
        if (imageFile instanceof File) {
          const uploadResponse = await uploadProductImage(product.id, imageFile);
          if (uploadResponse.status && uploadResponse.data?.imageUrl) {
            form.setValue('imageFile', undefined, { shouldDirty: false });
            setPreviewUrl(uploadResponse.data.imageUrl);
            toast.success('Cập nhật sản phẩm và ảnh thành công');
          } else {
            toast.error(uploadResponse.message ?? 'Tải ảnh sản phẩm không thành công');
          }
        } else {
          toast.success(response.message);
        }
      } else {
        toast.error(response.message);
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={cn('space-y-6', className)}>
        <div className="space-y-6">
          <Card className="overflow-hidden border border-border/60 bg-card shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
                <Package className="h-5 w-5 text-primary" />
                Thông tin sản phẩm
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Cập nhật tên, mô tả, danh mục và giá bán của sản phẩm.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 px-6 py-6">
              <div className="space-y-2">
                <div className="space-y-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tên sản phẩm</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Nhập tên sản phẩm"
                            value={field.value}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mô tả</FormLabel>
                        <FormControl>
                          <Textarea
                            rows={6}
                            placeholder="Mô tả ngắn gọn về sản phẩm..."
                            value={field.value ?? ''}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <FormField
                      control={form.control}
                      name="categoryItemId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Danh mục</FormLabel>
                          <FormControl>
                            <CategoryItemCombobox
                              categories={categories}
                              selectedCategoryItemId={
                                typeof field.value === 'number' ? field.value : null
                              }
                              onSelect={(item) => field.onChange(item?.id ?? undefined)}
                              placeholder="Chọn danh mục"
                              emptyText="Không tìm thấy danh mục phù hợp"
                              isDisabled={isSubmitting}
                              allowClear={false}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <FormField
                      control={form.control}
                      name="storeMenuId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Menu cửa hàng</FormLabel>
                          <FormControl>
                            <StoreMenuCombobox
                              storeMenus={storeMenus}
                              selectedStoreMenuId={
                                typeof field.value === 'number' ? field.value : null
                              }
                              onSelect={(menu) => {
                                if (!menu) {
                                  field.onChange(undefined);
                                  return;
                                }
                                field.onChange(menu.id);
                              }}
                              placeholder="Chọn menu cửa hàng"
                              emptyText="Không tìm thấy menu phù hợp"
                              isDisabled={isSubmitting}
                              allowClear={false}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Giá bán (đ)</FormLabel>
                          <FormControl>
                            <NumericFormat
                              customInput={Input}
                              value={field.value ?? ''}
                              onValueChange={({ floatValue }) =>
                                field.onChange(floatValue ?? undefined)
                              }
                              onBlur={field.onBlur}
                              thousandSeparator="."
                              decimalSeparator=","
                              decimalScale={0}
                              allowNegative={false}
                              placeholder="Ví dụ: 120.000"
                              suffix=" ₫"
                              inputMode="numeric"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <FormField
                      control={form.control}
                      name="salePrice"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Giá khuyến mãi (đ)</FormLabel>
                          <FormControl>
                            <NumericFormat
                              customInput={Input}
                              value={field.value ?? ''}
                              onValueChange={({ floatValue }) => {
                                if (floatValue === undefined || floatValue === null) {
                                  field.onChange(null);
                                } else {
                                  field.onChange(floatValue);
                                }
                              }}
                              onBlur={field.onBlur}
                              thousandSeparator="."
                              decimalSeparator=","
                              decimalScale={0}
                              allowNegative={false}
                              placeholder="Để trống nếu không áp dụng"
                              suffix=" ₫"
                              inputMode="numeric"
                            />
                          </FormControl>
                          <p className="text-xs text-muted-foreground">
                            Nhập giá khuyến mãi (có thể là 0 để miễn phí) để kích hoạt thời gian áp
                            dụng và giới hạn flash sale. Để trống nếu không áp dụng khuyến mãi.
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="overflow-hidden border border-border/60 bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
                  <ImageIcon className="h-5 w-5 text-primary" />
                  Ảnh sản phẩm
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Tải lên ảnh đại diện mới hoặc xóa ảnh hiện có của sản phẩm.
                </CardDescription>
              </CardHeader>
              <CardContent className="px-6 py-6">
                <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border/60 bg-muted/30 p-6 transition hover:border-primary/50">
                  <ImageDropzone
                    defaultUrl={previewUrl}
                    aspect="square"
                    size="xl"
                    alt={product.name ?? 'Ảnh sản phẩm'}
                    onUpload={handleImageUpload}
                  />
                  <p className="text-xs text-muted-foreground text-center">
                    Định dạng hỗ trợ: JPG, JPEG, PNG. Kích thước tối đa 5MB. Khuyến khích sử dụng
                    ảnh vuông để hiển thị đẹp hơn.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="h-full overflow-hidden border border-border/60 bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
                  <BadgePercent className="h-5 w-5 text-primary" />
                  Cấu hình khuyến mãi
                </CardTitle>
                <CardDescription>
                  Nhập giá khuyến mãi (bao gồm 0 cho sản phẩm miễn phí) để giới hạn số lượng và thời
                  gian áp dụng ưu đãi. Để trống nếu không áp dụng khuyến mãi.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 px-6 py-6">
                <Alert
                  className={cn(
                    'border-dashed text-sm',
                    hasSalePrice
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-500/10 dark:text-emerald-200'
                      : 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-500/10 dark:text-amber-100',
                  )}
                >
                  <AlertDescription>
                    {hasSalePrice
                      ? 'Khuyến mãi đang bật, bạn có thể điều chỉnh giới hạn số lượng và khung thời gian áp dụng bên dưới.'
                      : 'Hãy nhập giá khuyến mãi (có thể là 0 để miễn phí) ở phần trên để kích hoạt các thiết lập số lượng và thời gian. Để trống nếu không áp dụng khuyến mãi.'}
                  </AlertDescription>
                </Alert>

                <div className="grid gap-4 md:grid-cols-2">
                  <div
                    className={cn('space-y-2 transition-opacity', !hasSalePrice && 'opacity-60')}
                  >
                    <FormField
                      control={form.control}
                      name="quantity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Số lượng</FormLabel>
                          <FormControl>
                            <NumericFormat
                              customInput={Input}
                              value={field.value ?? ''}
                              onValueChange={({ floatValue }) =>
                                field.onChange(floatValue ?? undefined)
                              }
                              onBlur={field.onBlur}
                              thousandSeparator="."
                              decimalSeparator=","
                              decimalScale={0}
                              allowNegative={false}
                              placeholder="Để trống nếu không theo dõi"
                              inputMode="numeric"
                              disabled={!hasSalePrice}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div
                    className={cn('space-y-2 transition-opacity', !hasSalePrice && 'opacity-60')}
                  >
                    <FormField
                      control={form.control}
                      name="limitedFlashSaleQuantity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Giới hạn (tùy chọn)</FormLabel>
                          <FormControl>
                            <NumericFormat
                              customInput={Input}
                              value={field.value ?? ''}
                              onValueChange={({ floatValue }) =>
                                field.onChange(floatValue ?? undefined)
                              }
                              onBlur={field.onBlur}
                              thousandSeparator="."
                              decimalSeparator=","
                              decimalScale={0}
                              allowNegative={false}
                              placeholder="Chỉ nhập khi bật flash sale"
                              inputMode="numeric"
                              disabled={!hasSalePrice}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <p className="text-xs text-muted-foreground">
                      {hasSalePrice
                        ? 'Giới hạn số lượng áp dụng khuyến mãi.'
                        : 'Không cần nhập nếu không thiết lập khuyến mãi.'}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div
                    className={cn('space-y-2 transition-opacity', !hasSalePrice && 'opacity-60')}
                  >
                    <FormField
                      control={form.control}
                      name="startDate"
                      render={({ field }) => {
                        const parsedValue = field.value ? parseISO(field.value) : undefined;
                        const safeValue =
                          parsedValue && !Number.isNaN(parsedValue.getTime())
                            ? parsedValue
                            : undefined;

                        return (
                          <FormItem>
                            <FormLabel>Ngày bắt đầu áp dụng</FormLabel>
                            <FormControl>
                              <DatePicker
                                value={safeValue}
                                placeholder="Chọn ngày bắt đầu"
                                onChange={(date) =>
                                  field.onChange(date ? format(date, 'yyyy-MM-dd') : undefined)
                                }
                                disabled={!hasSalePrice}
                                enableClear
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        );
                      }}
                    />
                  </div>

                  <div
                    className={cn('space-y-2 transition-opacity', !hasSalePrice && 'opacity-60')}
                  >
                    <FormField
                      control={form.control}
                      name="endDate"
                      render={({ field }) => {
                        const parsedValue = field.value ? parseISO(field.value) : undefined;
                        const safeValue =
                          parsedValue && !Number.isNaN(parsedValue.getTime())
                            ? parsedValue
                            : undefined;

                        return (
                          <FormItem>
                            <FormLabel>Ngày kết thúc áp dụng</FormLabel>
                            <FormControl>
                              <DatePicker
                                value={safeValue}
                                placeholder="Chọn ngày kết thúc"
                                onChange={(date) =>
                                  field.onChange(date ? format(date, 'yyyy-MM-dd') : undefined)
                                }
                                disabled={!hasSalePrice}
                                enableClear
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        );
                      }}
                    />
                  </div>
                </div>

                {hasSalePrice && (
                  <Alert className="border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-500/10 dark:text-amber-200">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription className="text-xs">
                      <strong>Hướng dẫn hủy khuyến mãi:</strong> Để tắt khuyến mãi, vui lòng đặt cả
                      hai ngày bắt đầu và ngày kết thúc về ngày trong quá khứ (trước ngày hiện tại).
                      Sau đó lưu để áp dụng thay đổi.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={() => router.replace(`/stores/${storeId}/products`)}
          >
            Hủy
          </Button>
          <Button type="submit" disabled={isSubmitting} className="min-w-32">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Đang lưu...
              </>
            ) : (
              'Lưu thay đổi'
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
