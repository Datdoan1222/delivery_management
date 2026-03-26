'use client';

import { updateLocationArea } from '@/actions/area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useAreaById } from '@/hooks/use-area-by-id';
import { formatLatLong } from '@/lib/code-utils';
import { UpdateLocationAreaData, updateLocationAreaSchema } from '@/schemas/area.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Eye, EyeOff, MapPin, Navigation, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

interface UpdateLocationFormProps {
  areaId: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function UpdateLocationForm({ areaId, isOpen, setIsOpen }: UpdateLocationFormProps) {
  const [showPreview, setShowPreview] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  // const { data: areaInfo } = useQuery(areaByIdOptions(areaId));
  const { area: areaInfo, isLoading: isLoadingArea } = useAreaById(areaId);

  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: updateLocationArea,
    onSuccess: (data) => {
      if (data.success) {
        form.reset();
        setIsOpen(false);
        void queryClient.invalidateQueries({
          queryKey: ['area', areaId],
        });
        toast.success('Cập nhật vị trí thành công');
      }
    },
  });

  const form = useForm({
    resolver: zodResolver(updateLocationAreaSchema),
    defaultValues: {
      latitude: String(formatLatLong(areaInfo?.location)?.lat) || '',
      longitude: String(formatLatLong(areaInfo?.location)?.lng) || '',
      areaId: areaId,
    },
  });

  useEffect(() => {
    if (areaInfo) {
      form.reset({
        latitude: String(formatLatLong(areaInfo?.location)?.lat) || '',
        longitude: String(formatLatLong(areaInfo?.location)?.lng) || '',
        areaId: areaId,
      });
    }
  }, [areaInfo, form, areaId]);

  const latitude = form.watch('latitude');
  const longitude = form.watch('longitude');

  function onSubmit(values: UpdateLocationAreaData) {
    //format '10.971770296450728, 106.76913939411088'
    console.log('Submitting location:', values);
    const location = `${values.latitude}, ${values.longitude}`;
    mutate({
      areaId: values.areaId,
      location: location,
    });
  }

  function getCurrentLocation() {
    if (navigator.geolocation) {
      setIsGettingLocation(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          form.setValue('latitude', position.coords.latitude.toString());
          form.setValue('longitude', position.coords.longitude.toString());
          setIsGettingLocation(false);
        },
        (error) => {
          console.error('Không thể lấy vị trí:', error);
          setIsGettingLocation(false);
        },
      );
    }
  }

  const hasValidCoordinates =
    latitude &&
    longitude &&
    !isNaN(Number.parseFloat(latitude)) &&
    !isNaN(Number.parseFloat(longitude));

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[640px]">
        <DialogHeader>
          <DialogTitle>Điểm trung tâm</DialogTitle>
          <DialogDescription>
            Vui lòng chọn tọa độ làm trung tâm cho khu vực này. Thao tác này sẽ ảnh hưởng đến việc
            tính khoảng cách giao hàng.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="latitude"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      Vĩ độ
                      <Badge variant="secondary" className="text-xs">
                        Bắt buộc
                      </Badge>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="40.7128"
                        {...field}
                        className="font-mono text-sm"
                        type="number"
                        step="any"
                      />
                    </FormControl>
                    <FormDescription className="text-xs text-muted-foreground">
                      Khoảng hợp lệ: từ -90 đến 90 độ
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="longitude"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      Kinh độ
                      <Badge variant="secondary" className="text-xs">
                        Bắt buộc
                      </Badge>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="-74.0060"
                        {...field}
                        className="font-mono text-sm"
                        type="number"
                        step="any"
                      />
                    </FormControl>
                    <FormDescription className="text-xs text-muted-foreground">
                      Khoảng hợp lệ: từ -180 đến 180 độ
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={getCurrentLocation}
                disabled={isGettingLocation}
                className="flex items-center gap-2 bg-transparent"
              >
                <Navigation className={`w-4 h-4 ${isGettingLocation ? 'animate-spin' : ''}`} />
                {isGettingLocation ? 'Đang lấy vị trí...' : 'Dùng vị trí hiện tại'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowPreview((prev) => !prev)}
                className="flex items-center gap-2"
                disabled={!hasValidCoordinates}
              >
                {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showPreview ? 'Ẩn bản đồ' : 'Xem bản đồ'}
              </Button>
            </div>

            {hasValidCoordinates && (
              <div className="p-3 bg-muted/50 rounded-lg border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <MapPin className="w-4 h-4" />
                  Xem trước tọa độ
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Vĩ độ:</span> {latitude}°
                  </div>
                  <div>
                    <span className="font-medium">Kinh độ:</span> {longitude}°
                  </div>
                </div>
              </div>
            )}

            {showPreview && hasValidCoordinates && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Xem trước bản đồ</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="rounded-lg overflow-hidden border-t">
                    <iframe
                      title="Google Maps Preview"
                      width="100%"
                      height="300"
                      frameBorder="0"
                      loading="lazy"
                      className="w-full"
                      src={`https://www.google.com/maps?q=${latitude},${longitude}&hl=vi&z=15&output=embed`}
                      allowFullScreen
                    ></iframe>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex justify-end pt-4 border-t">
              <Button
                type="submit"
                className="flex items-center gap-2 min-w-[120px]"
                disabled={!hasValidCoordinates}
              >
                <Save className="w-4 h-4" />
                Lưu vị trí
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
