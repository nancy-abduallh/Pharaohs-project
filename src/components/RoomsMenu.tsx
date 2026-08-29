import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Landmark } from "lucide-react";
import { pharaohs } from "@/data/pharaohs";
import { cn } from "@/lib/utils";


export function RoomsMenu({ className }: { className?: string }) {
    const [open, setOpen] = useState(false);
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const clearCloseTimer = () => {
        if (closeTimer.current) {
            clearTimeout(closeTimer.current);
            closeTimer.current = null;
        }
    };

    const openMenu = () => {
        clearCloseTimer();
        setOpen(true);
    };

    const scheduleClose = () => {
        clearCloseTimer();
        closeTimer.current = setTimeout(() => setOpen(false), 150);
    };

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        const onClickOutside = (e: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(e.target as Node)
            ) {
                setOpen(false);
            }
        };
        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("mousedown", onClickOutside);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("mousedown", onClickOutside);
        };
    }, [open]);

    useEffect(() => () => clearCloseTimer(), []);

    return (
        <div
            ref={containerRef}
            className={cn("relative", className)}
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
        >
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-haspopup="true"
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-foreground/80 transition hover:bg-gold/20 hover:text-foreground"
            >
                القاعات
                <ChevronDown
                    className={cn(
                        "h-3.5 w-3.5 transition-transform duration-300",
                        open && "rotate-180",
                    )}
                />
            </button>

            <div
                className={cn(
                    "absolute top-full right-0 z-50 pt-3 transition-all duration-200",
                    open
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-2 opacity-0",
                )}
            >
                <div className="stone-texture w-[min(92vw,640px)] rounded-3xl border border-gold/40 bg-papyrus/98 p-4 shadow-gold backdrop-blur">
                    <div className="hieroglyph-band mb-3 rounded-full" />
                    <div className="mb-3 flex items-center gap-2 px-1 text-xs font-semibold text-muted-foreground">
                        <Landmark className="h-3.5 w-3.5 text-primary" />
                        تجوّل بين قاعات المتحف
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {pharaohs.map((p) => (
                            <Link
                                key={p.id}
                                to="/room/$id"
                                params={{ id: p.id }}
                                onClick={() => setOpen(false)}
                                className="group flex items-center gap-3 rounded-2xl border border-transparent p-2 transition hover:border-gold/40 hover:bg-gold/10"
                            >
                                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gold/40">
                                    <img
                                        src={p.cover}
                                        alt=""
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </span>
                                <span className="min-w-0">
                                    <span className="block truncate font-display text-[15px] font-bold text-foreground">
                                        قاعة {p.name}
                                    </span>
                                    <span className="block truncate text-[11px] font-semibold text-primary">
                                        {p.title}
                                    </span>
                                    <span className="block truncate text-[11px] text-muted-foreground">
                                        {p.dynasty}
                                    </span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function RoomsMenuMobile({ onNavigate }: { onNavigate: () => void }) {
    const [open, setOpen] = useState(true);
    return (
        <div>
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="flex w-full items-center justify-between py-2.5 text-sm font-semibold text-foreground"
            >
                القاعات
                <ChevronDown
                    className={cn(
                        "h-4 w-4 transition-transform duration-300",
                        open && "rotate-180",
                    )}
                />
            </button>
            {open && (
                <div className="grid grid-cols-2 gap-2 pb-2">
                    {pharaohs.map((p) => (
                        <Link
                            key={p.id}
                            to="/room/$id"
                            params={{ id: p.id }}
                            onClick={onNavigate}
                            className="flex items-center gap-2 rounded-xl border border-gold/30 bg-secondary/40 p-2"
                        >
                            <span className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-gold/40">
                                <img
                                    src={p.cover}
                                    alt=""
                                    className="h-full w-full object-cover"
                                />
                            </span>
                            <span className="truncate text-xs font-semibold text-foreground">
                                قاعة {p.name}
                            </span>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}