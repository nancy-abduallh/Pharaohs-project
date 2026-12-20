import { Expand, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function ImageLightbox({
  src,
  alt,
  caption,
  subtitle,
  objectPosition = "50% 30%",
  className,
  imageClassName,
}: {
  src: string;
  alt: string;
  caption?: string;
  subtitle?: string;
  objectPosition?: string;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`تكبير صورة: ${alt}`}
          className={cn(
            "group relative block h-full w-full cursor-zoom-in overflow-hidden",
            className,
          )}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            style={{ objectPosition }}
            className={cn(
              "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
              imageClassName,
            )}
          />
          {/* Subtle hover overlay on desktop */}
          <span className="absolute inset-0 bg-obsidian/0 transition-colors duration-300 group-hover:bg-obsidian/22" />
          {/* Always-visible compact zoom cue for mobile + desktop discoverability */}
          <span className="glass-obsidian absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-gold-light shadow-gold transition-transform duration-300 group-hover:scale-110">
            <Expand className="h-4 w-4" />
          </span>
        </button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="w-[min(94vw,920px)] max-w-none border-none bg-transparent p-0 shadow-none"
      >
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <DialogDescription className="sr-only">
          {subtitle ?? `عرض مكبّر لصورة ${alt}`}
        </DialogDescription>
        <div className="relative overflow-hidden rounded-[26px] border border-gold/50 bg-obsidian shadow-relief-lg">
          <img
            src={src}
            alt={alt}
            className="max-h-[76svh] w-full bg-obsidian object-contain"
          />

          <div className="flex items-center justify-between gap-4 border-t border-gold/25 bg-obsidian-soft/95 px-5 py-3.5 text-papyrus">
            <div className="min-w-0">
              <p className="truncate py-0.5 font-display text-lg leading-relaxed font-bold text-gold-light">
                {caption ?? alt}
              </p>
              {subtitle && (
                <p className="truncate text-xs leading-normal text-papyrus/70">
                  {subtitle}
                </p>
              )}
            </div>
            <DialogClose
              aria-label="إغلاق"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gold/45 bg-papyrus/10 text-papyrus transition hover:bg-gold/25"
            >
              <X className="h-4 w-4" />
            </DialogClose>
          </div>
          <div className="hieroglyph-band opacity-75" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
