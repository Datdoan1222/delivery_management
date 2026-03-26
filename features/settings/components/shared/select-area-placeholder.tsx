import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

export default function SelectAreaPlaceholder() {
  return (
    <Card className="justify-center gap-4 border-dashed border-primary/40 bg-muted/40 text-center">
      <CardHeader className="gap-2 text-center justify-items-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <MapPin className="h-6 w-6" />
        </div>
        <CardTitle className="text-base font-semibold md:text-lg">
          Chọn khu vực để hiển thị cài đặt
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-2 text-sm text-muted-foreground">
        <p>Vui lòng chọn một khu vực từ bộ lọc phía trên để hiển thị các thiết lập chi tiết.</p>
        <p className="text-xs">Sau khi chọn, các thẻ cấu hình sẽ được hiển thị tương ứng.</p>
      </CardContent>
    </Card>
  );
}

