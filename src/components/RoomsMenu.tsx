import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ChevronDown, Landmark, Rotate3d } from "lucide-react";
import { pharaohs, toArabicDigits } from "@/data/pharaohs";
import { cn } from "@/lib/utils";
import { MUSEUM_EASE } from "@/components/MotionPrimitives";

export function RoomsMenu({
  heroMode = false,
  isActive = false,
}: {
  heroMode?: boolean;
  isActive?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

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
    closeTimer.current = setTimeout(() => setOpen(false), 160);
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
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "relative flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
          heroMode
            ? isActive || open
              ? "text-ink"
              : "text-papyrus/90 hover:text-papyrus"
            : isActive || open
              ? "text-ink"
              : "text-foreground/75 hover:text-foreground",
        )}
      >
        {(isActive || open) && (
          <motion.span
            layoutId="desktop-nav-pill"
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="absolute inset-0 z-0 rounded-full bg-gold-gradient shadow-gold"
          />
        )}
        <span className="relative z-10">القاعات</span>
        <ChevronDown
          className={cn(
            "relative z-10 h-3.5 w-3.5 transition-transform duration-300",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: MUSEUM_EASE }}
            className="absolute top-full left-1/2 z-50 w-[min(92vw,680px)] -translate-x-1/2 pt-3"
          >
            <div className="stone-texture overflow-hidden rounded-3xl border border-gold/45 bg-card/98 p-4 shadow-relief-lg backdrop-blur-xl">
              <div className="mb-3 flex items-center justify-between border-b border-gold/25 px-2 pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                  <Landmark className="h-4 w-4 text-primary" />
                  <span>
                    قاعات العرض البانورامية ({toArabicDigits(pharaohs.length)})
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[10px] font-semibold text-secondary-foreground">
                  <Rotate3d className="h-3 w-3 text-primary" />
                  <span>
                    جولة <bdi dir="ltr">٣٦٠°</bdi> تفاعلية
                  </span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {pharaohs.map((p, idx) => {
                  const active = pathname === `/room/${p.id}`;
                  return (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.03 }}
                    >
                      <Link
                        to="/room/$id"
                        params={{ id: p.id }}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "group flex items-center gap-3 rounded-2xl border p-2.5 transition-all duration-300",
                          active
                            ? "border-gold/70 bg-gold/15"
                            : "border-transparent hover:border-gold/40 hover:bg-secondary/80",
                        )}
                      >
                        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gold/35 bg-secondary shadow-sm">
                          <img
                            src={p.cover}
                            alt=""
                            decoding="async"
                            style={{ objectPosition: p.coverPosition }}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <span className="absolute right-0.5 bottom-0.5 rounded bg-obsidian/85 px-1 text-[9px] font-bold text-gold-light">
                            {p.indexLabel}
                          </span>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="truncate py-0.5 font-display text-[15px] leading-relaxed font-bold text-foreground">
                              {p.name}
                            </span>
                            <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-primary opacity-0 transition-all duration-300 group-hover:-translate-x-0.5 group-hover:opacity-100" />
                          </span>
                          <span className="block truncate py-0.5 text-[11px] leading-normal font-semibold text-primary">
                            {p.title}
                          </span>
                          <span className="block truncate text-[10px] leading-normal text-muted-foreground">
                            {p.dynasty} · {toArabicDigits(p.artifacts.length)}{" "}
                            قطع
                          </span>
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
