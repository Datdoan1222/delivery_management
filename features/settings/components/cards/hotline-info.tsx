'use client';
import UpdateHotlineInfoForm from '@/app/(authenticated)/settings/_components/form/update-hotline-info-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { truncateUrl } from '@/lib/utils/string';
import { ISetting } from '@/types/setting';
import { Check, Contact, Copy, ExternalLink, Phone, SettingsIcon } from 'lucide-react';
import { Route } from 'next';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

interface HotlineInfoProps {
  setting: ISetting;
}

export default function HotlineInfo({ setting }: HotlineInfoProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedHotline, setCopiedHotline] = useState(false);
  const [copiedFanpage, setCopiedFanpage] = useState(false);

  const copyToClipboard = async (text: string, type: 'hotline' | 'fanpage') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'hotline') {
        setCopiedHotline(true);
        setTimeout(() => setCopiedHotline(false), 2000);
      } else {
        setCopiedFanpage(true);
        setTimeout(() => setCopiedFanpage(false), 2000);
      }
      toast.success('Đã sao chép vào clipboard');
    } catch (error) {
      toast.error('Không thể sao chép');
    }
  };

  return (
    <>
      <Card className="w-full group border-none transition-all duration-300 h-fit">
        <CardHeader className="relative z-10">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl">
              <Contact className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold uppercase">Thông tin liên hệ</CardTitle>
              <CardDescription className="font-medium">
                Cập nhật hotline và fanpage của khu vực
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3 rounded-xl border border-border/60 p-3 dark:border-white/10">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Phone className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-muted-foreground">Hotline</p>
              {setting?.hotline ? (
                <div className="flex items-center gap-2">
                  <Link
                    href={`tel:${setting.hotline}`}
                    className="text-sm font-medium hover:text-primary transition-colors"
                  >
                    {setting.hotline}
                  </Link>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          onClick={() => copyToClipboard(setting.hotline, 'hotline')}
                          className="p-1 hover:bg-primary/10 rounded transition-colors"
                        >
                          {copiedHotline ? (
                            <Check className="h-3 w-3 text-green-500" />
                          ) : (
                            <Copy className="h-3 w-3 text-muted-foreground" />
                          )}
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{copiedHotline ? 'Đã sao chép' : 'Sao chép số điện thoại'}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              ) : (
                <span className="text-sm text-muted-foreground italic">chưa cập nhật</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border/60 p-3 dark:border-white/10">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
              <ExternalLink className="h-4 w-4 text-blue-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-muted-foreground">Fanpage</p>
              {setting?.fanpage ? (
                <div className="flex items-center gap-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Link
                          href={setting.fanpage as Route<`${string}`>}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-500 hover:text-blue-600 transition-colors font-medium truncate flex-1"
                        >
                          {truncateUrl(setting.fanpage, 35)}
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="bottom">
                        <p>{setting.fanpage}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          onClick={() => copyToClipboard(setting.fanpage, 'fanpage')}
                          className="p-1 hover:bg-blue-500/10 rounded transition-colors flex-shrink-0"
                        >
                          {copiedFanpage ? (
                            <Check className="h-3 w-3 text-green-500" />
                          ) : (
                            <Copy className="h-3 w-3 text-muted-foreground" />
                          )}
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{copiedFanpage ? 'Đã sao chép' : 'Sao chép link'}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              ) : (
                <span className="text-sm text-muted-foreground italic">chưa cập nhật</span>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter className="relative z-10">
          <Button
            onClick={() => setIsOpen(true)}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white cursor-pointer"
          >
            <SettingsIcon size={18} />
            Cài đặt
          </Button>
        </CardFooter>
      </Card>

      {isOpen && setting && (
        <UpdateHotlineInfoForm setting={setting} isOpen={isOpen} setIsOpen={setIsOpen} />
      )}
    </>
  );
}
