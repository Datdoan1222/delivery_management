"use client"

import * as React from "react"
import Image from "next/image"
import { Eye, X, ZoomIn, ZoomOut, Download, RotateCcw } from "lucide-react"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface DialogPreviewProps {
  preview: string
  alt: string
  onDownload?: () => void
  triggerVariant?: React.ComponentProps<typeof Button>["variant"]
  triggerSize?: React.ComponentProps<typeof Button>["size"]
  triggerClassName?: string
}

export function DialogPreview({
  preview,
  alt,
  onDownload,
  triggerVariant = "secondary",
  triggerSize = "icon",
  triggerClassName,
}: DialogPreviewProps) {
  const [zoom, setZoom] = React.useState(100)
  const [open, setOpen] = React.useState(false)
  const maxZoom = 200
  const minZoom = 50

  const handleZoomIn = React.useCallback(() => setZoom((prev) => Math.min(prev + 25, maxZoom)), [])
  const handleZoomOut = React.useCallback(() => setZoom((prev) => Math.max(prev - 25, minZoom)), [])
  const handleReset = React.useCallback(() => setZoom(100), [])

  React.useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowUp":
        case "+":
          event.preventDefault()
          handleZoomIn()
          break
        case "ArrowDown":
        case "-":
          event.preventDefault()
          handleZoomOut()
          break
        case "0":
        case " " /* space */:
          event.preventDefault()
          handleReset()
          break
        default:
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, handleReset, handleZoomIn, handleZoomOut])

  const zoomLabel = `${zoom}%`

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size={triggerSize}
          variant={triggerVariant}
          className={cn("h-8 w-8 transition-all duration-200 hover:scale-110", triggerClassName)}
        >
          <Eye className="h-4 w-4" />
          <span className="sr-only">Xem ảnh lớn</span>
        </Button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="flex max-w-[min(960px,95vw)] flex-col overflow-hidden border border-border/60 bg-background/98 p-0 shadow-2xl"
      >
        <DialogHeader className="flex flex-row items-center justify-between border-b border-border/60 bg-card/60 px-5 py-3">
          <DialogTitle className="text-base font-semibold text-foreground">Xem ảnh</DialogTitle>
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="text-xs font-medium">{zoomLabel}</span>
            <div className="flex items-center gap-1.5">
              <Button
                size="icon"
                variant="ghost"
                onClick={handleZoomOut}
                disabled={zoom === minZoom}
                className="h-8 w-8 hover:bg-accent"
              >
                <ZoomOut className="h-4 w-4" />
                <span className="sr-only">Thu nhỏ</span>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={handleReset}
                disabled={zoom === 100}
                className="h-8 w-8 hover:bg-accent"
              >
                <RotateCcw className="h-4 w-4" />
                <span className="sr-only">Về mặc định</span>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={handleZoomIn}
                disabled={zoom === maxZoom}
                className="h-8 w-8 hover:bg-accent"
              >
                <ZoomIn className="h-4 w-4" />
                <span className="sr-only">Phóng to</span>
              </Button>
              {onDownload ? (
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={onDownload}
                  className="h-8 w-8 hover:bg-accent"
                >
                  <Download className="h-4 w-4" />
                  <span className="sr-only">Tải xuống</span>
                </Button>
              ) : null}
              <DialogClose asChild>
                <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-accent">
                  <X className="h-4 w-4" />
                  <span className="sr-only">Đóng</span>
                </Button>
              </DialogClose>
            </div>
          </div>
        </DialogHeader>

        <div className="relative flex max-h-[80vh] flex-1 items-center justify-center bg-gradient-to-b from-background/40 to-muted/20 p-4">
          <div className="relative max-h-[70vh] w-full overflow-auto">
            <div
              className="flex items-center justify-center transition-transform duration-200 ease-out"
              style={{ transform: `scale(${zoom / 100})`, transformOrigin: "center" }}
            >
              <Image
                src={preview || "/placeholder.svg"}
                alt={alt}
                width={1200}
                height={900}
                className="max-h-[70vh] w-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
