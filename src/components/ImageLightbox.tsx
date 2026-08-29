import { Expand } from "lucide-react";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function ImageLightbox({
    src,
    alt,
    className,
    imageClassName,
}: {
    src: string;
    alt: string;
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
                        className={cn(
                            "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
                            imageClassName,
                        )}
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/30 group-hover:opacity-100">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-papyrus/90 text-foreground shadow-gold">
                            <Expand className="h-5 w-5" />
                        </span>
                    </span>
                </button>
            </DialogTrigger>

            <DialogContent
                showCloseButton={false}
                className="max-w-4xl border-none bg-transparent p-0 shadow-none sm:rounded-3xl"
            >
                <DialogTitle className="sr-only">{alt}</DialogTitle>
                <div className="relative overflow-hidden rounded-3xl border-2 border-gold/50 bg-ink shadow-gold">
                    <img
                        src={src}
                        alt={alt}
                        className="max-h-[85vh] w-full object-contain"
                    />
                    <div className="hieroglyph-band absolute inset-x-0 bottom-0" />
                    <DialogClose
                        className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-papyrus/90 text-lg leading-none text-foreground shadow-relief backdrop-blur transition hover:bg-gold/30 cursor-pointer"
                        aria-label="إغلاق"
                    >
                        ×
                    </DialogClose>
                </div>
            </DialogContent>
        </Dialog>
    );
}