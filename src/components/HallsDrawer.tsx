import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, Check, Compass, Landmark, Rotate3d } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { eras, pharaohs, toArabicDigits, type EraKey } from "@/data/pharaohs";
import { useAppState } from "@/lib/app-state";
import { cn } from "@/lib/utils";

export function HallsDrawer() {
  const { hallsDrawerOpen, setHallsDrawerOpen } = useAppState();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [selectedEra, setSelectedEra] = useState<EraKey>("all");

  const filtered =
    selectedEra === "all"
      ? pharaohs
      : pharaohs.filter((p) => p.era === selectedEra);

  return (
    <Drawer open={hallsDrawerOpen} onOpenChange={setHallsDrawerOpen}>
      <DrawerContent className="flex max-h-[86svh] flex-col overflow-hidden border-t border-gold/45 bg-card/98 backdrop-blur-xl md:hidden">
        <DrawerHeader className="border-b border-gold/20 px-5 pt-3 pb-3 text-right">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-gradient text-ink shadow-gold">
                <Landmark className="h-4.5 w-4.5" />
              </span>
              <div>
                <DrawerTitle className="font-display text-xl font-bold text-foreground">
                  قاعات المتحف
                </DrawerTitle>
                <DrawerDescription className="text-xs text-muted-foreground">
                  اختر قاعة لبدء الجولة البانورامية <bdi dir="ltr">٣٦٠°</bdi>
                </DrawerDescription>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/40 bg-secondary px-2.5 py-1 text-[10px] font-bold text-secondary-foreground">
              <Rotate3d className="h-3 w-3 text-primary" />
              {toArabicDigits(filtered.length)}{" "}
              {filtered.length === 1
                ? "قاعة"
                : filtered.length === 2
                  ? "قاعتان"
                  : "قاعات"}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5 pb-1">
            {eras.map((era) => {
              const active = selectedEra === era.key;
              return (
                <button
                  key={era.key}
                  type="button"
                  onClick={() => setSelectedEra(era.key)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-bold transition-all active:scale-95",
                    active
                      ? "border-gold bg-gold-gradient text-ink shadow-gold"
                      : "border-gold/30 bg-secondary/60 text-foreground/80",
                  )}
                >
                  {era.label}
                </button>
              );
            })}
          </div>
        </DrawerHeader>

        <div className="flex-1 overflow-y-auto px-4 pt-3 pb-8">
          <div className="space-y-2.5">
            {filtered.map((p) => {
              const isCurrent = pathname === `/room/${p.id}`;
              return (
                <Link
                  key={p.id}
                  to="/room/$id"
                  params={{ id: p.id }}
                  onClick={() => setHallsDrawerOpen(false)}
                  className={cn(
                    "flex items-center gap-3.5 rounded-2xl border p-2.5 transition-all active:scale-[0.98]",
                    isCurrent
                      ? "border-gold bg-gold/15 shadow-gold"
                      : "border-gold/25 bg-secondary/35 hover:bg-secondary/70",
                  )}
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gold/40 bg-secondary">
                    <img
                      src={p.cover}
                      alt={p.name}
                      decoding="async"
                      style={{ objectPosition: p.coverPosition }}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute right-1 bottom-1 rounded-md bg-obsidian/80 px-1.5 py-0.5 text-[9px] font-bold text-gold-light">
                      {p.indexLabel}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate py-0.5 font-display text-lg leading-relaxed font-bold text-foreground">
                        {p.name}
                      </span>
                      {isCurrent && (
                        <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-gold-gradient px-2 py-0.5 text-[9px] font-bold text-ink">
                          <Check className="h-2.5 w-2.5" />
                          الحالية
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs leading-normal font-semibold text-primary">
                      {p.title}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] leading-normal text-muted-foreground">
                      {p.dynasty} · {p.period}
                    </p>
                  </div>

                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
                      isCurrent
                        ? "border-gold bg-gold-gradient text-ink"
                        : "border-gold/30 bg-card text-primary",
                    )}
                  >
                    {isCurrent ? (
                      <Compass className="h-4 w-4" />
                    ) : (
                      <ArrowLeft className="h-4 w-4" />
                    )}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
