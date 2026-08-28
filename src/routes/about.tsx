import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { pharaohs } from "@/data/pharaohs";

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
        content: "منهج توثيق القطع الأثرية والتجربة البانورامية وإتاحة الوصول لذوي الإعاقة السمعية.",
      },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { value: `${pharaohs.length}`, label: "قاعة بانورامية" },
  { value: `${pharaohs.reduce((n, p) => n + p.artifacts.length, 0)}`, label: "قطعة أثرية موثّقة" },
  { value: "١٠٠٪", label: "تغطية بلغة الإشارة" },
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-28 md:px-8">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center font-display text-4xl font-bold text-gold-gradient md:text-5xl"
      >
        عن المشروع
      </motion.h1>

      <p className="mt-6 text-center text-[15px] leading-9 text-foreground/85">
        متحف الفراعنة الافتراضي مشروع تخرج لطلاب كلية الآثار المصرية، يهدف إلى توثيق مجموعة مختارة
        من القطع الأثرية لملوك وملكات مصر القديمة وعرضها في تجربة رقمية تحاكي زيارة المتحف: مشهد
        بانورامي بزاوية ٣٦٠ درجة لكل قاعة، ووصف علمي مبسّط لكل قطعة، وتعليق صوتي عربي، وفيديو ترجمة
        بلغة الإشارة.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-3xl border border-gold/35 bg-card p-6 text-center shadow-relief"
          >
            <p className="font-display text-3xl font-bold text-gold-gradient">{s.value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <section className="mt-12 space-y-6 rounded-3xl border border-gold/35 bg-card p-6 shadow-relief md:p-8">
        <div>
          <h2 className="mb-2 text-xl font-bold text-foreground">منهج التوثيق</h2>
          <p className="text-sm leading-8 text-muted-foreground">
            اختار الفريق لكل ملك أو ملكة ثلاث قطع تمثّل عصره: قطعة جنائزية، وقطعة فنية أو نقش،
            وقطعة من الحياة اليومية أو الإدارة. ويشمل كل سجل اسم القطعة، ومادة الصنع، ووصفًا يشرح
            وظيفتها ودلالتها الرمزية.
          </p>
        </div>
        <div>
          <h2 className="mb-2 text-xl font-bold text-foreground">التجربة البانورامية</h2>
          <p className="text-sm leading-8 text-muted-foreground">
            بُنيت القاعات على صور بانورامية كروية تُعرض داخل مجسم ثلاثي الأبعاد، ويستطيع الزائر
            السحب للتدوير الكامل ٣٦٠ درجة، والتقريب، وتشغيل الدوران التلقائي، والعرض بملء الشاشة.
          </p>
        </div>
        <div>
          <h2 className="mb-2 text-xl font-bold text-foreground">إتاحة الوصول</h2>
          <p className="text-sm leading-8 text-muted-foreground">
            كل قطعة مرفقة بتعليق صوتي عربي للزوار ضعاف البصر أو من يفضّلون الاستماع، وفيديو ترجمة
            بلغة الإشارة على يمين الوصف لزوار الصمّ، مع اتجاه واجهة كامل من اليمين إلى اليسار.
          </p>
        </div>
        <div>
          <h2 className="mb-2 text-xl font-bold text-foreground">ملاحظة عن المواد المعروضة</h2>
          <p className="text-sm leading-8 text-muted-foreground">
            الصور ومقاطع الفيديو والتعليقات الصوتية في هذه النسخة مواد تجريبية أُنتجت لأغراض العرض
            الأكاديمي، وتُستبدل لاحقًا بالتصوير الميداني الفعلي للقطع والترجمة المسجّلة بلغة
            الإشارة.
          </p>
        </div>
      </section>
    </div>
  );
}
