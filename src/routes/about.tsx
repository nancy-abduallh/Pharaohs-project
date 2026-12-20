import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  Accessibility,
  ArrowLeft,
  BookOpen,
  Compass,
  FlaskConical,
  Sparkles,
} from "lucide-react";
import { pharaohs, pharaohsChronological } from "@/data/pharaohs";
import {
  AnimatedCounter,
  CartoucheDivider,
  MUSEUM_EASE,
  MuseumReveal,
  SpotlightCard,
} from "@/components/MotionPrimitives";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "عن المشروع — متحف الفراعنة الافتراضي" },
      {
        name: "description",
        content:
          "فكرة مشروع التخرج ومنهج التوثيق وإتاحة الوصول في متحف الفراعنة الافتراضي لطلاب كلية الآثار المصرية.",
      },
      { property: "og:title", content: "عن المشروع — متحف الفراعنة الافتراضي" },
      {
        property: "og:description",
        content:
          "منهج توثيق القطع الأثرية والتجربة البانورامية وإتاحة الوصول لذوي الإعاقة السمعية.",
      },
    ],
  }),
  component: AboutPage,
});

const totalArtifacts = pharaohs.reduce((n, p) => n + p.artifacts.length, 0);

const pillars = [
  {
    index: "٠١",
    icon: BookOpen,
    title: "منهج التوثيق العلمي",
    text: "اختار الفريق لكل ملك أو ملكة ثلاث قطع تمثّل عصره: قطعة جنائزية، وقطعة فنية أو نقش، وقطعة من الحياة اليومية أو الإدارة. ويشمل كل سجل رمز التصنيف واسم القطعة ومادة الصنع ودلالتها الرمزية.",
  },
  {
    index: "٠٢",
    icon: Compass,
    title: "التجربة البانورامية ٣٦٠°",
    text: "بُنيت القاعات على صور بانورامية كروية تُعرض داخل مجسم ثلاثي الأبعاد عبر Three.js، مع دعم السحب السلس بالقصور الذاتي، والتقريب بعجلة الفأرة أو باللمس، والدوران التلقائي، وملء الشاشة.",
  },
  {
    index: "٠٣",
    icon: Accessibility,
    title: "إتاحة الوصول للجميع",
    text: "كل قطعة مرفقة بتعليق صوتي عربي مع شريط تحكم تفاعلي وسرعة تشغيل متعددة، وفيديو ترجمة بلغة الإشارة مع نافذة تكبير واضحة، وواجهة عربية متكاملة تدعم القراءة من اليمين إلى اليسار.",
  },
  {
    index: "٠٤",
    icon: FlaskConical,
    title: "ملاحظة عن المواد المعروضة",
    text: "الصور ومقاطع الفيديو والتعليقات الصوتية في هذه النسخة مواد تجريبية أُنتجت لأغراض العرض الأكاديمي، وتُستبدل لاحقًا بالتصوير الميداني الفعلي للقطع والترجمة المسجّلة بلغة الإشارة.",
  },
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-22 md:px-8 md:pt-30">
      {/* Editorial Hero */}
      <motion.header
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: MUSEUM_EASE }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/45 bg-secondary/80 px-4 py-1.5 text-[11px] font-bold text-secondary-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          كلية الآثار المصرية · مشروع تخرج
        </span>
        <h1 className="font-display text-4xl font-bold text-bronze-gradient md:text-5xl lg:text-6xl">
          عن مشروع المتحف الافتراضي
        </h1>
        <p className="mt-5 text-[15px] leading-9 text-foreground/85 md:text-base">
          متحف الفراعنة الافتراضي مبادرة أكاديمية تهدف إلى توثيق مختارات من آثار
          ملوك وملكات مصر القديمة وعرضها في تجربة رقمية تحاكي زيارة المتحف
          الفعلي، مع التزام كامل بإتاحة المعرفة عبر النص والصوت ولغة الإشارة.
        </p>
        <CartoucheDivider className="mt-6" />
      </motion.header>

      {/* Animated Stats Grid */}
      <div className="mt-10 grid grid-cols-2 gap-4 md:mt-14 md:grid-cols-4 md:gap-5">
        <SpotlightCard className="rounded-[24px] border border-gold/35 bg-card p-5 text-center shadow-relief md:p-6">
          <p className="font-display text-4xl font-bold text-bronze-gradient">
            <AnimatedCounter value={pharaohs.length} />
          </p>
          <p className="mt-1.5 text-xs font-semibold text-muted-foreground sm:text-sm">
            قاعة بانورامية
          </p>
        </SpotlightCard>

        <SpotlightCard className="rounded-[24px] border border-gold/35 bg-card p-5 text-center shadow-relief md:p-6">
          <p className="font-display text-4xl font-bold text-bronze-gradient">
            <AnimatedCounter value={totalArtifacts} />
          </p>
          <p className="mt-1.5 text-xs font-semibold text-muted-foreground sm:text-sm">
            قطعة أثرية موثّقة
          </p>
        </SpotlightCard>

        <SpotlightCard className="rounded-[24px] border border-gold/35 bg-card p-5 text-center shadow-relief md:p-6">
          <p className="font-display text-4xl font-bold text-bronze-gradient">
            <bdi dir="ltr">
              <AnimatedCounter value={100} suffix="٪" />
            </bdi>
          </p>
          <p className="mt-1.5 text-xs font-semibold text-muted-foreground sm:text-sm">
            تغطية بلغة الإشارة
          </p>
        </SpotlightCard>

        <SpotlightCard className="rounded-[24px] border border-gold/35 bg-card p-5 text-center shadow-relief md:p-6">
          <p className="font-display text-4xl font-bold text-bronze-gradient">
            <bdi dir="ltr">
              <AnimatedCounter value={360} suffix="°" />
            </bdi>
          </p>
          <p className="mt-1.5 text-xs font-semibold text-muted-foreground sm:text-sm">
            رؤية تفاعلية كاملة
          </p>
        </SpotlightCard>
      </div>

      {/* Methodology Pillars */}
      <section className="mt-12 md:mt-16">
        <MuseumReveal className="mb-7 text-center">
          <h2 className="font-display text-2xl font-bold text-bronze-gradient md:text-4xl">
            منهج العمل والتصميم
          </h2>
        </MuseumReveal>

        <div className="grid gap-5 md:grid-cols-2">
          {pillars.map((pillar, i) => (
            <motion.article
              key={pillar.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.42,
                delay: (i % 2) * 0.05,
                ease: MUSEUM_EASE,
              }}
            >
              <SpotlightCard className="h-full rounded-[26px] border border-gold/35 bg-card p-6 shadow-relief transition hover:border-gold/60 hover:shadow-relief-lg">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-ink shadow-gold">
                    <pillar.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-3xl font-bold text-gold/35">
                    {pillar.index}
                  </span>
                </div>
                <h3 className="mb-2 font-display text-xl font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-8 text-muted-foreground">
                  {pillar.text}
                </p>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Chronological Museum Directory */}
      <section className="mt-14 md:mt-18">
        <MuseumReveal className="mb-7 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 text-xs font-bold text-primary">
              رحلة عبر ٢٥٠٠ عام
            </p>
            <h2 className="font-display text-2xl font-bold text-bronze-gradient md:text-3xl">
              دليل القاعات وفق التسلسل الزمني
            </h2>
          </div>
          <Link
            to="/room/$id"
            params={{ id: pharaohsChronological[0]!.id }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          >
            ابدأ من أقدم قاعة
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        </MuseumReveal>

        <div className="space-y-3">
          {pharaohsChronological.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.38,
                delay: i * 0.03,
                ease: MUSEUM_EASE,
              }}
            >
              <Link
                to="/room/$id"
                params={{ id: p.id }}
                className="group flex items-center gap-4 rounded-2xl border border-gold/30 bg-card p-3 shadow-relief transition hover:border-gold/65 hover:bg-secondary/50 active:scale-[0.99]"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gold/35">
                  <img
                    src={p.cover}
                    alt={p.name}
                    style={{ objectPosition: p.coverPosition }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display text-lg font-bold text-foreground">
                      {p.name}
                    </p>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-primary">
                      {p.eraLabel}
                    </span>
                  </div>
                  <p className="truncate text-xs text-muted-foreground">
                    {p.period} · {p.dynasty} · {p.title}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-secondary/70 text-primary transition group-hover:bg-gold-gradient group-hover:text-ink">
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
