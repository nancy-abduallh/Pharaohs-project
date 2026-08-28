import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, Ear, Headphones, Rotate3d, Sparkles } from "lucide-react";
import { pharaohs, HERO_VIDEO } from "@/data/pharaohs";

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
        content: "قاعات بانورامية ٣٦٠° لآثار توت عنخ آمون ونفرتيتي ورمسيس الثاني وحتشبسوت وخوفو وكليوباترا.",
      },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Rotate3d,
    title: "قاعات بانورامية ٣٦٠°",
    text: "تنقّل داخل كل قاعة بالسحب والتقريب كما لو كنت واقفًا بين القطع الأثرية.",
  },
  {
    icon: Headphones,
    title: "تعليق صوتي عربي",
    text: "لكل قطعة أثرية شرح صوتي مسجّل بصوت واضح يرافق النص المكتوب.",
  },
  {
    icon: Ear,
    title: "ترجمة بلغة الإشارة",
    text: "فيديو ترجمة لكل وصف على يمين الصفحة لضمان وصول المعرفة لذوي الإعاقة السمعية.",
  },
];

function Index() {
  return (
    <div>
      <section className="relative min-h-[92vh] overflow-hidden">
        <video
          src={HERO_VIDEO}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,oklch(0.28_0.05_70/72%),oklch(0.32_0.06_75/45%),var(--background))]" />

        <div className="relative mx-auto flex min-h-[92vh] max-w-5xl flex-col items-center justify-center px-4 pt-24 text-center md:px-8">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-papyrus/20 px-5 py-2 text-xs font-semibold text-papyrus backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" />
            مشروع تخرج — كلية الآثار المصرية
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="font-display text-4xl leading-[1.35] font-bold text-gold-gradient drop-shadow md:text-6xl"
          >
            متحف الفراعنة الافتراضي
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="mt-5 max-w-2xl text-base leading-9 text-papyrus/90 md:text-lg"
          >
            ادخل قاعات ملوك وملكات مصر القديمة، ودوّر المشهد ٣٦٠ درجة، واستمع إلى حكاية كل قطعة
            أثرية بالنص والصوت ولغة الإشارة.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-9 flex flex-wrap justify-center gap-3"
          >
            <a
              href="#halls"
              className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3 text-sm font-bold text-ink shadow-gold transition hover:brightness-110"
            >
              ابدأ الزيارة
              <ArrowLeft className="h-4 w-4" />
            </a>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-papyrus/15 px-7 py-3 text-sm font-bold text-papyrus backdrop-blur transition hover:bg-papyrus/30"
            >
              عن المشروع
            </Link>
          </motion.div>
        </div>

        <div className="hieroglyph-band absolute inset-x-0 bottom-0" />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="rounded-3xl border border-gold/35 bg-card p-6 shadow-relief"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-ink shadow-gold">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mb-2 text-lg font-bold text-foreground">{f.title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="halls" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-8 md:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-gold-gradient md:text-4xl">
            قاعات المتحف
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-muted-foreground">
            ست قاعات لكل منها مشهد بانورامي كامل وثلاث قطع أثرية موثّقة بالنص والصوت ولغة الإشارة.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pharaohs.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            >
              <Link
                to="/room/$id"
                params={{ id: p.id }}
                className="group block overflow-hidden rounded-3xl border border-gold/40 bg-card shadow-relief transition duration-500 hover:-translate-y-2 hover:shadow-gold"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={p.cover}
                    alt={`قاعة ${p.name}`}
                    loading="lazy"
                    className="aspect-4/3 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.28_0.05_70/78%),transparent_60%)]" />
                  <span className="absolute top-3 right-3 rounded-full border border-gold/50 bg-papyrus/85 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur">
                    {p.dynasty}
                  </span>
                  <div className="absolute inset-x-4 bottom-3">
                    <h3 className="font-display text-2xl font-bold text-gold-gradient">{p.name}</h3>
                    <p className="text-[12px] font-semibold text-papyrus/90">{p.title}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="mb-4 line-clamp-3 text-sm leading-7 text-muted-foreground">
                    {p.intro}
                  </p>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-muted-foreground">{p.period}</span>
                    <span className="inline-flex items-center gap-1.5 text-primary">
                      دخول القاعة
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
