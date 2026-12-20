import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  Compass,
  Layers,
  Rotate3d,
} from "lucide-react";
import { getPharaoh, pharaohs, toArabicDigits } from "@/data/pharaohs";
import { PanoramaViewer } from "@/components/PanoramaViewer";
import { ArtifactRow } from "@/components/ArtifactRow";
import { CartoucheDivider, MUSEUM_EASE } from "@/components/MotionPrimitives";
import { useAppState } from "@/lib/app-state";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/room/$id")({
  loader: ({ params }) => {
    const pharaoh = getPharaoh(params.id);
    if (!pharaoh) throw notFound();
    return { pharaoh };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "القاعة غير متاحة — متحف الفراعنة" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { pharaoh } = loaderData;
    const title = `قاعة ${pharaoh.name} — متحف الفراعنة الافتراضي`;
    const description = pharaoh.intro;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: RoomPage,
});

function RoomPage() {
  const { pharaoh } = Route.useLoaderData();
  const { setLastRoomId, setHallsDrawerOpen } = useAppState();
  const [activeSection, setActiveSection] = useState<string>("panorama");

  const index = pharaohs.findIndex((p) => p.id === pharaoh.id);
  const prev = pharaohs[(index - 1 + pharaohs.length) % pharaohs.length]!;
  const next = pharaohs[(index + 1) % pharaohs.length]!;

  useEffect(() => {
    setLastRoomId(pharaoh.id);
    setActiveSection("panorama");
  }, [pharaoh.id, setLastRoomId]);

  useEffect(() => {
    const ids = [
      "panorama",
      ...pharaoh.artifacts.map((a) => `artifact-${a.id}`),
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top?.target.id) {
          setActiveSection(top.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pharaoh.artifacts]);

  const jumpTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    setActiveSection(targetId);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-20 md:px-8 md:pt-28">
      {/* Desktop Breadcrumb & Hall Stepper */}
      <div className="mb-7 hidden items-center justify-between gap-4 md:flex">
        <nav
          aria-label="مسار التصفح"
          className="flex items-center gap-2 text-xs font-semibold text-muted-foreground"
        >
          <Link to="/" className="transition hover:text-primary">
            الرئيسية
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" />
          <Link to="/" hash="halls" className="transition hover:text-primary">
            القاعات
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" />
          <span className="text-foreground">قاعة {pharaoh.name}</span>
        </nav>

        <div className="flex items-center gap-1.5 rounded-full border border-gold/30 bg-card/80 px-3 py-1.5 shadow-relief">
          <span className="ml-1 text-[10.5px] font-bold text-muted-foreground">
            <bdi dir="ltr">
              {pharaoh.indexLabel} / {toArabicDigits(pharaohs.length)}
            </bdi>
          </span>
          {pharaohs.map((p) => {
            const current = p.id === pharaoh.id;
            return (
              <Link
                key={p.id}
                to="/room/$id"
                params={{ id: p.id }}
                aria-label={`الانتقال إلى قاعة ${p.name}`}
                title={`قاعة ${p.name}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  current
                    ? "w-7 bg-gold-gradient"
                    : "w-2 bg-gold/35 hover:bg-gold/70",
                )}
              />
            );
          })}
        </div>
      </div>

      {/* Editorial Hall Header */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: MUSEUM_EASE }}
        className="mb-6 text-center md:mb-9"
      >
        <div className="mb-3 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/40 bg-secondary/80 px-4 py-1.5 text-[11px] font-bold text-secondary-foreground">
          <span className="text-primary">القاعة {pharaoh.indexLabel}</span>
          <span className="h-1 w-1 rounded-full bg-gold" />
          <span>{pharaoh.dynasty}</span>
          <span className="h-1 w-1 rounded-full bg-gold" />
          <span>{pharaoh.period}</span>
        </div>

        <h1 className="font-display text-3xl font-bold text-bronze-gradient sm:text-4xl md:text-5xl lg:text-6xl">
          قاعة {pharaoh.name}
        </h1>
        <p className="mt-1.5 text-sm font-bold text-primary md:text-base">
          {pharaoh.title}
        </p>
        <p className="mx-auto mt-3 max-w-3xl text-[14px] leading-8 text-foreground/85 sm:text-[15.5px] sm:leading-9">
          {pharaoh.intro}
        </p>
        <CartoucheDivider className="mt-5" />
      </motion.header>

      {/* 360° Panorama Showcase */}
      <motion.section
        id="panorama"
        initial={{ opacity: 0, y: 24, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.08, ease: MUSEUM_EASE }}
        className="scroll-mt-28"
      >
        <PanoramaViewer
          image={pharaoh.panorama}
          label={`مشهد \u2066٣٦٠°\u2069 — قاعة ${pharaoh.name}`}
        />
      </motion.section>

      {/* Sticky Quick-Jump Segmented Control */}
      <div className="sticky top-[58px] z-30 -mx-4 mt-7 px-4 py-2 md:top-[72px] md:mx-0 md:px-0">
        <div className="no-scrollbar glass-surface isolate mx-auto flex max-w-3xl items-center gap-1 overflow-x-auto rounded-full border border-gold/35 p-1.5 shadow-nav-float">
          <button
            type="button"
            onClick={() => jumpTo("panorama")}
            className={cn(
              "relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-colors sm:px-4",
              activeSection === "panorama"
                ? "text-ink"
                : "text-foreground/75 hover:text-foreground",
            )}
          >
            {activeSection === "panorama" && (
              <motion.span
                layoutId="room-jump-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 z-0 rounded-full bg-gold-gradient shadow-gold"
              />
            )}
            <Rotate3d className="relative z-10 h-3.5 w-3.5" />
            <span className="relative z-10">
              بانوراما <bdi dir="ltr">٣٦٠°</bdi>
            </span>
          </button>

          {pharaoh.artifacts.map((artifact, idx) => {
            const targetId = `artifact-${artifact.id}`;
            const active = activeSection === targetId;
            return (
              <button
                key={artifact.id}
                type="button"
                onClick={() => jumpTo(targetId)}
                className={cn(
                  "relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-colors sm:px-4",
                  active
                    ? "text-ink"
                    : "text-foreground/75 hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="room-jump-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-full bg-gold-gradient shadow-gold"
                  />
                )}
                <span className="relative z-10 opacity-75">
                  {toArabicDigits(idx + 1)}
                </span>
                <span className="relative z-10 max-w-[130px] truncate py-0.5 leading-normal">
                  {artifact.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Artifacts Catalog */}
      <section className="mt-8 md:mt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
              <Layers className="h-3.5 w-3.5" />
              مقتنيات القاعة الموثّقة
            </p>
            <h2 className="font-display text-2xl font-bold text-bronze-gradient md:text-4xl">
              القطع الأثرية في القاعة
            </h2>
          </div>
          <span className="rounded-full border border-gold/35 bg-secondary/70 px-3.5 py-1.5 text-xs font-bold text-secondary-foreground">
            {toArabicDigits(pharaoh.artifacts.length)} قطع · صوت + لغة إشارة
          </span>
        </div>

        <div className="grid gap-6 md:gap-8">
          {pharaoh.artifacts.map((artifact, i) => (
            <ArtifactRow key={artifact.id} artifact={artifact} index={i} />
          ))}
        </div>
      </section>

      {/* Rich Visual Adjacent Hall Navigation */}
      <nav aria-label="التنقل بين القاعات" className="mt-14 md:mt-18">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-foreground md:text-2xl">
            تابع جولتك داخل المتحف
          </h3>
          <button
            type="button"
            onClick={() => setHallsDrawerOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-primary md:hidden"
          >
            <Compass className="h-3.5 w-3.5" />
            كل القاعات
          </button>
          <Link
            to="/"
            hash="halls"
            className="hidden items-center gap-1.5 text-xs font-bold text-primary hover:underline md:inline-flex"
          >
            <Compass className="h-3.5 w-3.5" />
            عرض كل القاعات
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            to="/room/$id"
            params={{ id: prev.id }}
            className="group flex items-center gap-4 overflow-hidden rounded-[24px] border border-gold/35 bg-card p-3 shadow-relief transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/65 hover:shadow-relief-lg active:scale-[0.985]"
          >
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-gold/40 sm:h-24 sm:w-24">
              <img
                src={prev.cover}
                alt={prev.name}
                style={{ objectPosition: prev.coverPosition }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="min-w-0 flex-1">
              <span className="mb-1 inline-flex items-center gap-1 text-[11px] font-bold text-muted-foreground">
                <ArrowRight className="h-3.5 w-3.5 text-primary transition-transform group-hover:translate-x-1" />
                القاعة السابقة · {prev.indexLabel}
              </span>
              <p className="truncate py-0.5 font-display text-xl leading-relaxed font-bold text-foreground sm:text-2xl">
                {prev.name}
              </p>
              <p className="truncate text-xs leading-normal font-semibold text-primary">
                {prev.title}
              </p>
            </div>
          </Link>

          <Link
            to="/room/$id"
            params={{ id: next.id }}
            className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-[24px] border border-gold/55 bg-obsidian-surface p-3 text-papyrus shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.985]"
          >
            <div className="min-w-0 flex-1 pr-2">
              <span className="mb-1 inline-flex items-center gap-1 text-[11px] font-bold text-gold-light">
                القاعة التالية · {next.indexLabel}
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              </span>
              <p className="truncate py-1 font-display text-xl leading-relaxed font-bold text-gold-gradient sm:text-2xl">
                {next.name}
              </p>
              <p className="truncate text-xs leading-normal font-medium text-papyrus/75">
                {next.title}
              </p>
            </div>
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-gold/45 sm:h-24 sm:w-24">
              <img
                src={next.cover}
                alt={next.name}
                style={{ objectPosition: next.coverPosition }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </Link>
        </div>
      </nav>
    </div>
  );
}
