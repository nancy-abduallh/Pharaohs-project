import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  ArrowLeft,
  ChevronDown,
  Clock,
  Ear,
  HandHelping,
  Headphones,
  Layers,
  Rotate3d,
  Sparkles,
} from "lucide-react";
import {
  eras,
  featuredArtifacts,
  HERO_VIDEO,
  pharaohs,
  pharaohsChronological,
  toArabicDigits,
  type EraKey,
} from "@/data/pharaohs";
import {
  AmbientGoldMotes,
  CartoucheDivider,
  MUSEUM_EASE,
  MuseumReveal,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { ImageLightbox } from "@/components/ImageLightbox";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "متحف الفراعنة الافتراضي — قاعات ٣٦٠° لآثار مصر القديمة" },
      {
        name: "description",
        content:
          "تجربة متحفية تفاعلية بزاوية ٣٦٠ درجة تعرض آثار ملوك وملكات مصر القديمة مع وصف عربي وتعليق صوتي وترجمة بلغة الإشارة.",
      },
      { property: "og:title", content: "متحف الفراعنة الافتراضي" },
      {
        property: "og:description",
        content:
          "قاعات بانورامية ٣٦٠° لآثار توت عنخ آمون ونفرتيتي ورمسيس الثاني وحتشبسوت وخوفو وكليوباترا.",
      },
    ],
  }),
  component: Index,
});

const features = [
  {
    index: "٠١",
    icon: Rotate3d,
    title: "قاعات بانورامية ٣٦٠°",
    text: "تنقّل داخل كل قاعة بالسحب والتقريب الحر مع حركة انسيابية تحاكي الوقوف بين القطع الأثرية.",
  },
  {
    index: "٠٢",
    icon: Headphones,
    title: "دليل صوتي عربي متكامل",
    text: "لكل قطعة أثرية شرح صوتي واضح مع شريط تحكم بالوقت وسرعة التشغيل يرافق النص المكتوب.",
  },
  {
    index: "٠٣",
    icon: Ear,
    title: "ترجمة كاملة بلغة الإشارة",
    text: "فيديو ترجمة بلغة الإشارة لكل قطعة قابل للتكبير لضمان وصول المعرفة للجميع بلا عوائق.",
  },
];

const heroStats = [
  { value: `${toArabicDigits(pharaohs.length)}`, label: "قاعات ملكية" },
  {
    value: `${toArabicDigits(pharaohs.reduce((n, p) => n + p.artifacts.length, 0))}`,
    label: "قطعة أثرية",
  },
  { value: "٣٦٠°", label: "جولة بانورامية" },
  { value: "١٠٠٪", label: "لغة إشارة" },
];

function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const [selectedEra, setSelectedEra] = useState<EraKey>("all");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.75], [0, 48]);

  const filteredPharaohs =
    selectedEra === "all"
      ? pharaohs
      : pharaohs.filter((p) => p.era === selectedEra);

  return (
    <div className="overflow-x-clip">
      {/* ================= HERO SECTION ================= */}
      <section
        ref={heroRef}
        className="relative flex min-h-[88svh] flex-col justify-between overflow-hidden bg-obsidian md:min-h-[94vh]"
      >
        <motion.div
          style={{ y: videoY, scale: videoScale }}
          className="absolute inset-0 will-change-transform"
        >
          <video
            src={HERO_VIDEO}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        </motion.div>

        {/* Rich cinematic scrim ensuring crisp text readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,oklch(0.14_0.025_58/78%)_0%,oklch(0.16_0.03_60/48%)_42%,oklch(0.14_0.022_56/86%)_88%,var(--background)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_40%,oklch(0.75_0.12_83/18%)_0%,transparent_70%)]"
        />

        <AmbientGoldMotes />

        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 pt-24 pb-8 text-center md:px-8 md:pt-28"
        >
          <motion.span
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: MUSEUM_EASE }}
            className="glass-obsidian mb-5 inline-flex items-center gap-2 rounded-full border border-gold/45 px-4 py-1.5 text-[11px] font-bold text-gold-light sm:px-5 sm:py-2 sm:text-xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            مشروع تخرج — كلية الآثار المصرية
          </motion.span>

          <motion.div
            initial={{ opacity: 1, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: MUSEUM_EASE }}
            className="drop-shadow-[0_6px_28px_oklch(0_0_0/55%)]"
          >
            <h1 className="gold-shimmer font-display text-[2.45rem] leading-[1.52] font-bold sm:text-5xl sm:leading-[1.48] md:text-7xl">
              متحف الفراعنة الافتراضي
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0.9, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: MUSEUM_EASE }}
            className="mt-4 max-w-2xl text-[14.5px] leading-8 text-papyrus/92 sm:mt-5 sm:text-base sm:leading-9 md:text-lg"
          >
            استكشف قاعات ملوك وملكات مصر القديمة، دوّر المشهد البانورامي ٣٦٠
            درجة، واستمع إلى قصة كل قطعة أثرية بالنص والصوت وترجمة لغة الإشارة.
          </motion.p>

          <motion.div
            initial={{ opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12, ease: MUSEUM_EASE }}
            className="mt-8 flex w-full max-w-md flex-col justify-center gap-3 sm:max-w-none sm:flex-row"
          >
            <a
              href="#halls"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold-gradient px-8 text-sm font-extrabold text-ink shadow-gold transition hover:brightness-105 active:scale-[0.97]"
            >
              ابدأ الزيارة
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </a>
            <Link
              to="/room/$id"
              params={{ id: "tutankhamun" }}
              className="glass-obsidian inline-flex h-12 items-center justify-center gap-2 rounded-full border border-gold/50 px-7 text-sm font-bold text-papyrus transition hover:border-gold hover:bg-obsidian/80 active:scale-[0.97]"
            >
              <Rotate3d className="h-4 w-4 text-gold-light" />
              دخول قاعة توت عنخ آمون
            </Link>
          </motion.div>

          {/* Compact museum stats strip */}
          <motion.div
            initial={{ opacity: 0.9, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: MUSEUM_EASE }}
            className="glass-obsidian mt-10 grid w-full max-w-3xl grid-cols-2 divide-x divide-x-reverse divide-gold/20 overflow-hidden rounded-2xl border border-gold/30 sm:grid-cols-4 md:mt-14 md:rounded-full"
          >
            {heroStats.map((s) => (
              <div key={s.label} className="px-3 py-3 text-center sm:py-3.5">
                <p className="font-display text-xl font-bold text-gold-light tabular-nums sm:text-2xl">
                  <bdi dir="ltr">{s.value}</bdi>
                </p>
                <p className="mt-0.5 text-[10.5px] font-medium text-papyrus/80 sm:text-[11px]">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative flex justify-center pb-5 md:pb-7">
          <a
            href="#experience"
            aria-label="التمرير للأسفل"
            className="animate-scroll-cue hidden h-9 w-9 items-center justify-center rounded-full border border-gold/45 bg-obsidian/45 text-gold-light backdrop-blur md:flex"
          >
            <ChevronDown className="h-4 w-4" />
          </a>
        </div>
        <div className="hieroglyph-band absolute inset-x-0 bottom-0" />
      </section>

      {/* ================= EXPERIENCE PILLARS ================= */}
      <section
        id="experience"
        className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20"
      >
        <MuseumReveal className="mb-8 text-center md:mb-12">
          <p className="mb-2 text-xs font-bold text-primary">
            تجربة متحفية متكاملة
          </p>
          <h2 className="font-display text-3xl font-bold text-bronze-gradient md:text-4xl">
            مصمَّم للجميع في كل زمان ومكان
          </h2>
          <CartoucheDivider className="mt-4" />
        </MuseumReveal>

        {/* Horizontal snap-scroll app carousel on mobile; 3-col grid on desktop */}
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.42,
                delay: i * 0.05,
                ease: MUSEUM_EASE,
              }}
              className="w-[84vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
            >
              <SpotlightCard className="group h-full rounded-[26px] border border-gold/35 bg-card p-6 shadow-relief transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-relief-lg">
                <div className="mb-5 flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-ink shadow-gold transition-transform duration-300 group-hover:scale-105">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-3xl font-bold text-gold/35 transition-colors group-hover:text-gold/65">
                    {f.index}
                  </span>
                </div>
                <h3 className="mb-2 font-display text-xl font-bold text-foreground">
                  {f.title}
                </h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  {f.text}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CHRONOLOGICAL HALLS EXPLORER ================= */}
      <section
        id="halls"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-8 md:px-8 md:py-12"
      >
        <MuseumReveal className="mb-8 text-center md:mb-10">
          <p className="mb-2 text-xs font-bold text-primary">
            أجنحة العرض الدائمة
          </p>
          <h2 className="font-display text-3xl font-bold text-bronze-gradient md:text-5xl">
            قاعات المتحف
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-muted-foreground md:text-[15px]">
            ست قاعات ملكية تمتد عبر أكثر من ٢٥٠٠ عام من الحضارة المصرية القديمة،
            كل قاعة مزوّدة بمشهد بانورامي <bdi dir="ltr">٣٦٠°</bdi> وثلاث قطع
            أثرية موثّقة بالكامل.
          </p>
          <CartoucheDivider className="mt-4" />
        </MuseumReveal>

        {/* Era Filter Tabs — symmetric 2x2 segmented control on mobile, pill bar on sm+ */}
        <div className="mb-8 flex justify-center">
          <div className="isolate grid w-full max-w-md grid-cols-2 gap-1.5 rounded-[22px] border border-gold/35 bg-card/90 p-1.5 shadow-relief sm:inline-flex sm:w-auto sm:max-w-none sm:items-center sm:gap-1 sm:rounded-full">
            {eras.map((era) => {
              const active = selectedEra === era.key;
              return (
                <button
                  key={era.key}
                  type="button"
                  onClick={() => setSelectedEra(era.key)}
                  className={cn(
                    "relative cursor-pointer rounded-2xl px-4 py-2.5 text-center text-xs font-bold transition-colors active:scale-[0.98] sm:shrink-0 sm:rounded-full sm:px-5 sm:py-2 sm:text-[13px]",
                    active
                      ? "text-ink"
                      : "text-foreground/75 hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="era-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 z-0 rounded-2xl bg-gold-gradient shadow-gold sm:rounded-full"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {era.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chronological Mini Timeline Strip */}
        <div className="mb-10 rounded-[24px] border border-gold/30 bg-card/75 p-4 shadow-relief backdrop-blur sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-foreground">
              <Clock className="h-3.5 w-3.5 text-primary" />
              الخط الزمني للملوك والملكات
            </span>
            <span className="text-[11px] font-semibold text-muted-foreground">
              ٢٥٨٩ ق.م — ٣٠ ق.م
            </span>
          </div>

          <div className="no-scrollbar relative flex snap-x snap-mandatory items-center gap-2.5 overflow-x-auto pb-1">
            {pharaohsChronological.map((p) => {
              const highlighted =
                selectedEra === "all" || p.era === selectedEra;
              return (
                <Link
                  key={p.id}
                  to="/room/$id"
                  params={{ id: p.id }}
                  className={cn(
                    "group flex shrink-0 snap-start items-center gap-2.5 rounded-2xl border px-3 py-2 transition-all active:scale-95",
                    highlighted
                      ? "border-gold/40 bg-secondary/75 hover:border-gold hover:bg-gold/15"
                      : "border-border bg-secondary/25 opacity-55 hover:opacity-90",
                  )}
                >
                  <img
                    src={p.cover}
                    alt=""
                    style={{ objectPosition: p.coverPosition }}
                    className="h-9 w-9 rounded-lg border border-gold/35 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate py-0.5 font-display text-sm leading-relaxed font-bold text-foreground">
                      {p.name}
                    </p>
                    <p className="text-[10px] font-semibold text-primary">
                      {p.yearLabel}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Halls Grid */}
        <motion.div
          layout
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPharaohs.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.04,
                  ease: MUSEUM_EASE,
                }}
              >
                <Link
                  to="/room/$id"
                  params={{ id: p.id }}
                  className="group block h-full active:scale-[0.985]"
                >
                  <SpotlightCard className="flex h-full flex-col overflow-hidden rounded-[28px] border border-gold/35 bg-card shadow-relief transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-relief-lg">
                    <div className="relative overflow-hidden">
                      <img
                        src={p.cover}
                        alt={`قاعة ${p.name}`}
                        loading="lazy"
                        style={{ objectPosition: p.coverPosition }}
                        className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.14_0.024_58/90%)_0%,oklch(0.16_0.024_58/32%)_48%,oklch(0.14_0.02_58/18%)_100%)]" />

                      {/* Top metadata pills */}
                      <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                        <span className="glass-obsidian inline-flex items-center gap-1.5 rounded-full border border-gold/45 px-3 py-1 text-[10.5px] font-bold text-gold-light">
                          <span>قاعة {p.indexLabel}</span>
                          <span className="h-1 w-1 rounded-full bg-gold" />
                          <span>{p.eraLabel}</span>
                        </span>
                        <span className="glass-obsidian inline-flex items-center gap-1 rounded-full border border-gold/40 px-2.5 py-1 text-[10px] font-bold text-papyrus">
                          <Rotate3d className="h-3 w-3 text-gold-light" />
                          <bdi dir="ltr">٣٦٠°</bdi>
                        </span>
                      </div>

                      {/* Bottom overlay title */}
                      <div className="absolute inset-x-4 bottom-4">
                        <p className="text-[11px] font-semibold leading-normal text-gold-light/95">
                          {p.title}
                        </p>
                        <h3 className="font-display text-[1.7rem] leading-[1.5] font-bold text-papyrus drop-shadow">
                          {p.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <p className="line-clamp-3 pb-0.5 text-sm leading-8 text-muted-foreground">
                        {p.intro}
                      </p>

                      <div className="mt-5 flex items-center justify-between border-t border-gold/20 pt-3.5 text-xs font-bold">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Layers className="h-3.5 w-3.5 text-primary" />
                          <span>{toArabicDigits(p.artifacts.length)} قطع</span>
                          <span className="text-gold/60">·</span>
                          <span>{p.period}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-primary">
                          دخول
                          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ================= OBSIDIAN ACCESSIBILITY BAND ================= */}
      <section className="bg-obsidian-surface relative my-16 overflow-hidden py-14 text-papyrus md:my-24 md:py-20">
        <div className="hieroglyph-band absolute inset-x-0 top-0 opacity-75" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/4 h-80 w-80 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
        />
        <AmbientGoldMotes className="opacity-55" />

        <div className="relative mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <MuseumReveal className="lg:col-span-5">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-[11px] font-bold text-gold-light">
                <HandHelping className="h-3.5 w-3.5" />
                إتاحة الوصول الشاملة
              </span>
              <h2 className="font-display text-3xl leading-[1.55] font-bold text-gold-gradient md:text-4xl">
                التراث المصري حقٌّ متاح لكل زائر
              </h2>
              <p className="mt-4 text-sm leading-8 text-papyrus/80 md:text-[15px]">
                صُمِّمت كل قاعة وكل قطعة أثرية منذ البداية لتخاطب مختلف الحواس:
                قراءة عربية سلسة، دليل صوتي تفاعلي، وترجمة فورية بلغة الإشارة
                متاحة بضغطة واحدة داخل كل بطاقة.
              </p>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/55 bg-gold/10 px-6 py-2.5 text-sm font-bold text-gold-light transition hover:bg-gold/20 active:scale-95"
              >
                تعرّف على منهج التوثيق
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </MuseumReveal>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {[
                {
                  icon: Rotate3d,
                  title: "رؤية مكانية",
                  desc: "سحب حر وتكبير وتحكم بالبوصلة داخل كل قاعة ثلاثية الأبعاد.",
                },
                {
                  icon: Headphones,
                  title: "وصف صوتي",
                  desc: "تحكم كامل بالتشغيل والسرعة والتقديم للاستماع المريح.",
                },
                {
                  icon: HandHelping,
                  title: "لغة الإشارة",
                  desc: "لوحة ترجمة مرئية عالية الوضوح مع نافذة عرض موسّعة.",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.42,
                    delay: i * 0.06,
                    ease: MUSEUM_EASE,
                  }}
                  className="rounded-2xl border border-gold/30 bg-papyrus/6 p-5 backdrop-blur-md transition-colors hover:border-gold/55 hover:bg-papyrus/10"
                >
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gold-gradient text-ink shadow-gold">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mb-1.5 font-display text-lg font-bold text-gold-light">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-7 text-papyrus/75">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <div className="hieroglyph-band absolute inset-x-0 bottom-0 opacity-75" />
      </section>

      {/* ================= CURATED ARTIFACT HIGHLIGHTS ================= */}
      <section className="mx-auto max-w-7xl px-4 pb-6 md:px-8">
        <MuseumReveal className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1.5 text-xs font-bold text-primary">
              مختارات المقتنيات
            </p>
            <h2 className="font-display text-3xl font-bold text-bronze-gradient md:text-4xl">
              أيقونات من داخل القاعات
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-6 text-muted-foreground">
            اضغط على أي قطعة لتكبيرها واستعراض تفاصيلها أو انتقل مباشرة إلى
            قاعتها.
          </p>
        </MuseumReveal>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-6">
          {featuredArtifacts.map(({ artifact, pharaoh }, i) => (
            <motion.div
              key={artifact.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: i * 0.03, ease: MUSEUM_EASE }}
              className="w-[62vw] max-w-[230px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-gold/30 bg-card shadow-relief transition hover:border-gold/60 hover:shadow-gold">
                <div className="relative aspect-square overflow-hidden">
                  <ImageLightbox
                    src={artifact.image}
                    alt={artifact.name}
                    caption={artifact.name}
                    subtitle={`قاعة ${pharaoh.name} · ${artifact.material}`}
                    objectPosition={artifact.imagePosition ?? "50% 25%"}
                  />
                </div>
                <Link
                  to="/room/$id"
                  params={{ id: pharaoh.id }}
                  className="flex flex-1 flex-col justify-between p-3 transition hover:bg-secondary/50"
                >
                  <p className="truncate py-0.5 font-display text-base leading-relaxed font-bold text-foreground">
                    {artifact.name}
                  </p>
                  <p className="mt-0.5 flex items-center justify-between text-[11px] leading-normal font-semibold text-primary">
                    <span className="truncate py-0.5">{pharaoh.name}</span>
                    <ArrowLeft className="h-3 w-3 shrink-0" />
                  </p>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
