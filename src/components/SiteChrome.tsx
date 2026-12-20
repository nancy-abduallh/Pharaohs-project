import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Headphones,
  Landmark,
  Moon,
  Rotate3d,
  Sun,
} from "lucide-react";
import { getPharaoh, pharaohs } from "@/data/pharaohs";
import { RoomsMenu } from "@/components/RoomsMenu";
import { ScrollProgressRail } from "@/components/MotionPrimitives";
import { useAppState } from "@/lib/app-state";
import { cn } from "@/lib/utils";

function ThemeToggleButton({ heroMode }: { heroMode: boolean }) {
  const { theme, toggleTheme } = useAppState();
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.88 }}
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "تبديل إلى الوضع النهاري" : "تبديل إلى الوضع الليلي"
      }
      className={cn(
        "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors md:h-10 md:w-10",
        heroMode
          ? "border-gold/45 bg-obsidian/45 text-gold-light hover:bg-obsidian/70"
          : "border-gold/35 bg-card/75 text-foreground hover:border-gold hover:bg-gold/15",
      )}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -45, opacity: 0.4, scale: 0.75 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.18 }}
        className="flex items-center justify-center"
      >
        {theme === "dark" ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )}
      </motion.span>
    </motion.button>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const isRoom = pathname.startsWith("/room/");
  const isAbout = pathname === "/about";

  const roomId = isRoom
    ? (pathname.replace("/room/", "").split("/")[0] ?? "")
    : "";
  const activePharaoh = isRoom ? getPharaoh(roomId) : undefined;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Crisp light-on-dark hero mode when sitting over the home hero video
  const heroMode = isHome && !scrolled;

  return (
    <header
      className={cn(
        "pt-safe fixed inset-x-0 top-0 z-50 transition-all duration-500",
        heroMode
          ? "bg-gradient-to-b from-obsidian/70 via-obsidian/30 to-transparent"
          : "glass-surface border-b border-gold/30 shadow-relief",
      )}
    >
      {/* Native Mobile App Top Bar */}
      <div className="flex h-14 items-center justify-between gap-2 px-4 md:hidden">
        {isRoom ? (
          <Link
            to="/"
            aria-label="العودة إلى الرئيسية"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-card/80 text-foreground active:scale-90"
          >
            <ArrowRight className="h-4.5 w-4.5" />
          </Link>
        ) : (
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-gradient text-ink shadow-gold">
              <Landmark className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <span
                className={cn(
                  "block truncate py-0.5 font-display text-base leading-normal font-bold",
                  heroMode ? "text-papyrus" : "text-foreground",
                )}
              >
                متحف الفراعنة
              </span>
              <span
                className={cn(
                  "block truncate text-[9px] font-semibold",
                  heroMode ? "text-gold-light/90" : "text-muted-foreground",
                )}
              >
                جولة <bdi dir="ltr">٣٦٠°</bdi> تفاعلية
              </span>
            </div>
          </Link>
        )}

        {isRoom && activePharaoh && (
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate py-0.5 font-display text-base leading-normal font-bold text-foreground">
              قاعة {activePharaoh.name}
            </p>
            <p className="truncate text-[10px] font-semibold text-primary">
              القاعة {activePharaoh.indexLabel} من ٠٦
            </p>
          </div>
        )}

        {isAbout && <span className="sr-only">عن المشروع</span>}

        <ThemeToggleButton heroMode={heroMode} />
      </div>

      {/* Desktop Navigation Bar */}
      <div className="mx-auto hidden max-w-7xl items-center justify-between px-8 py-3 md:flex">
        <Link to="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-gradient text-ink shadow-gold transition-transform duration-300 group-hover:scale-105">
            <Landmark className="h-5 w-5" />
          </span>
          <div>
            <span
              className={cn(
                "block py-0.5 font-display text-xl leading-normal font-bold transition-colors",
                heroMode ? "text-papyrus" : "text-foreground",
              )}
            >
              متحف الفراعنة
            </span>
            <span
              className={cn(
                "mt-0.5 block text-[10px] font-semibold transition-colors",
                heroMode ? "text-gold-light/85" : "text-muted-foreground",
              )}
            >
              المتحف الرقمي للآثار المصرية
            </span>
          </div>
        </Link>

        <nav
          aria-label="التنقل"
          className={cn(
            "isolate flex items-center gap-1 rounded-full border p-1 transition-all duration-300",
            heroMode
              ? "border-gold/30 bg-obsidian/35 backdrop-blur-md"
              : "border-gold/30 bg-secondary/50",
          )}
        >
          <Link
            to="/"
            className={cn(
              "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              heroMode
                ? isHome
                  ? "text-ink"
                  : "text-papyrus/90 hover:text-papyrus"
                : isHome
                  ? "text-ink"
                  : "text-foreground/75 hover:text-foreground",
            )}
          >
            {isHome && (
              <motion.span
                layoutId="desktop-nav-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 z-0 rounded-full bg-gold-gradient shadow-gold"
              />
            )}
            <span className="relative z-10">الرئيسية</span>
          </Link>

          <RoomsMenu heroMode={heroMode} isActive={isRoom} />

          <Link
            to="/about"
            className={cn(
              "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              heroMode
                ? isAbout
                  ? "text-ink"
                  : "text-papyrus/90 hover:text-papyrus"
                : isAbout
                  ? "text-ink"
                  : "text-foreground/75 hover:text-foreground",
            )}
          >
            {isAbout && (
              <motion.span
                layoutId="desktop-nav-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 z-0 rounded-full bg-gold-gradient shadow-gold"
              />
            )}
            <span className="relative z-10">عن المشروع</span>
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggleButton heroMode={heroMode} />
          <Link
            to="/room/$id"
            params={{ id: activePharaoh ? activePharaoh.id : "tutankhamun" }}
            className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-xs font-bold text-ink shadow-gold transition hover:brightness-105 active:scale-95"
          >
            <Rotate3d className="h-3.5 w-3.5" />
            <span>{isRoom ? "في القاعة" : "ابدأ الجولة"}</span>
          </Link>
        </div>
      </div>

      {!heroMode && <ScrollProgressRail />}
    </header>
  );
}

export function SiteFooter() {
  const { setHallsDrawerOpen } = useAppState();

  return (
    <footer className="bg-obsidian-surface relative mt-20 overflow-hidden text-papyrus">
      <div className="hieroglyph-band opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-36 md:px-8 md:pt-16 md:pb-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-gradient text-ink shadow-gold">
                <Landmark className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-gold-gradient">
                  متحف الفراعنة الافتراضي
                </h3>
                <p className="text-[11px] font-medium text-papyrus/65">
                  مشروع تخرج — كلية الآثار المصرية
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-8 text-papyrus/75">
              تجربة متحفية رقمية توثّق مقتنيات ملوك وملكات مصر القديمة داخل
              قاعات بانورامية ٣٦٠ درجة، مع وصف علمي وتعليق صوتي عربي وترجمة بلغة
              الإشارة لضمان وصول المعرفة للجميع.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-papyrus/5 px-3 py-1.5 text-[11px] font-semibold text-gold-light">
                <Rotate3d className="h-3.5 w-3.5" />
                <span>
                  جولة <bdi dir="ltr">٣٦٠°</bdi>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-papyrus/5 px-3 py-1.5 text-[11px] font-semibold text-gold-light">
                <Headphones className="h-3.5 w-3.5" />
                دليل صوتي + لغة إشارة
              </span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="mb-4 font-display text-lg font-bold text-gold-light">
              قاعات العرض
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {pharaohs.map((p) => (
                <Link
                  key={p.id}
                  to="/room/$id"
                  params={{ id: p.id }}
                  className="group flex items-center gap-2 text-sm text-papyrus/75 transition hover:text-gold-light"
                >
                  <span className="text-[10px] font-bold text-gold/70">
                    {p.indexLabel}
                  </span>
                  <span className="truncate py-0.5 leading-relaxed">
                    {p.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-4 font-display text-lg font-bold text-gold-light">
              روابط سريعة
            </h4>
            <ul className="space-y-2.5 text-sm text-papyrus/75">
              <li>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 hover:text-gold-light"
                >
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 hover:text-gold-light"
                >
                  عن المشروع ومنهج التوثيق
                </Link>
              </li>
              <li className="md:hidden">
                <button
                  type="button"
                  onClick={() => setHallsDrawerOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-gold-light"
                >
                  تصفّح القاعات السريع
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
              </li>
              <li>
                <Link
                  to="/room/$id"
                  params={{ id: "tutankhamun" }}
                  className="inline-flex items-center gap-1.5 text-gold-light hover:underline"
                >
                  ابدأ جولة توت عنخ آمون
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-gold/20 pt-6 text-center text-xs text-papyrus/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} متحف الفراعنة الافتراضي — جميع الحقوق
            محفوظة
          </p>
          <p>مُصمَّم بالكامل لدعم القراءة العربية من اليمين إلى اليسار</p>
        </div>
      </div>
    </footer>
  );
}
