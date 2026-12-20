import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Home, Info, Landmark, Rotate3d } from "lucide-react";
import { useAppState } from "@/lib/app-state";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { hallsDrawerOpen, setHallsDrawerOpen, lastRoomId } = useAppState();

  const isHome = pathname === "/" && !hallsDrawerOpen;
  const isRoom = pathname.startsWith("/room/") && !hallsDrawerOpen;
  const isAbout = pathname === "/about" && !hallsDrawerOpen;
  const isHalls = hallsDrawerOpen;

  return (
    <nav
      aria-label="التنقل الرئيسي"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 px-3 pt-1 md:hidden"
    >
      <div className="glass-surface isolate mx-auto mb-2 grid max-w-md grid-cols-4 items-center rounded-[22px] border border-gold/35 p-1.5 shadow-nav-float">
        <Link
          to="/"
          onClick={() => setHallsDrawerOpen(false)}
          className={cn(
            "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-[10px] font-bold transition-colors active:scale-95",
            isHome ? "text-ink" : "text-muted-foreground",
          )}
        >
          {isHome && (
            <motion.span
              layoutId="mobile-tab-indicator"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="absolute inset-0 z-0 rounded-2xl bg-gold-gradient shadow-gold"
            />
          )}
          <Home
            className="relative z-10 h-[19px] w-[19px]"
            strokeWidth={isHome ? 2.4 : 1.9}
          />
          <span className="relative z-10">الرئيسية</span>
        </Link>

        <button
          type="button"
          onClick={() => setHallsDrawerOpen(!hallsDrawerOpen)}
          className={cn(
            "relative flex cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-[10px] font-bold transition-colors active:scale-95",
            isHalls ? "text-ink" : "text-muted-foreground",
          )}
        >
          {isHalls && (
            <motion.span
              layoutId="mobile-tab-indicator"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="absolute inset-0 z-0 rounded-2xl bg-gold-gradient shadow-gold"
            />
          )}
          <Landmark
            className="relative z-10 h-[19px] w-[19px]"
            strokeWidth={isHalls ? 2.4 : 1.9}
          />
          <span className="relative z-10">القاعات</span>
        </button>

        <Link
          to="/room/$id"
          params={{ id: lastRoomId || "tutankhamun" }}
          onClick={() => setHallsDrawerOpen(false)}
          className={cn(
            "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-[10px] font-bold transition-colors active:scale-95",
            isRoom ? "text-ink" : "text-muted-foreground",
          )}
        >
          {isRoom && (
            <motion.span
              layoutId="mobile-tab-indicator"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="absolute inset-0 z-0 rounded-2xl bg-gold-gradient shadow-gold"
            />
          )}
          <Rotate3d
            className="relative z-10 h-[19px] w-[19px]"
            strokeWidth={isRoom ? 2.4 : 1.9}
          />
          <span className="relative z-10">
            جولة <bdi dir="ltr">٣٦٠°</bdi>
          </span>
        </Link>

        <Link
          to="/about"
          onClick={() => setHallsDrawerOpen(false)}
          className={cn(
            "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-[10px] font-bold transition-colors active:scale-95",
            isAbout ? "text-ink" : "text-muted-foreground",
          )}
        >
          {isAbout && (
            <motion.span
              layoutId="mobile-tab-indicator"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="absolute inset-0 z-0 rounded-2xl bg-gold-gradient shadow-gold"
            />
          )}
          <Info
            className="relative z-10 h-[19px] w-[19px]"
            strokeWidth={isAbout ? 2.4 : 1.9}
          />
          <span className="relative z-10">المشروع</span>
        </Link>
      </div>
    </nav>
  );
}
