import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getPharaoh, pharaohs } from "@/data/pharaohs";
import { PanoramaViewer } from "@/components/PanoramaViewer";
import { ArtifactRow } from "@/components/ArtifactRow";

export const Route = createFileRoute("/room/$id")({
  loader: ({ params }) => {
    const pharaoh = getPharaoh(params.id);
    if (!pharaoh) throw notFound();
    return { pharaoh };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "القاعة غير متاحة — متحف الفراعنة" }, { name: "robots", content: "noindex" }],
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
  const index = pharaohs.findIndex((p) => p.id === pharaoh.id);
  const prev = pharaohs[(index - 1 + pharaohs.length) % pharaohs.length]!;
  const next = pharaohs[(index + 1) % pharaohs.length]!;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 md:px-8">
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8 text-center"
      >
        <span className="mb-3 inline-block rounded-full border border-gold/45 bg-secondary px-4 py-1.5 text-[11px] font-semibold text-secondary-foreground">
          {pharaoh.dynasty} · {pharaoh.period}
        </span>
        <h1 className="font-display text-4xl font-bold text-gold-gradient md:text-5xl">
          قاعة {pharaoh.name}
        </h1>
        <p className="mt-2 text-sm font-semibold text-primary">{pharaoh.title}</p>
        <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-9 text-foreground/85">
          {pharaoh.intro}
        </p>
      </motion.header>

      <PanoramaViewer image={pharaoh.panorama} label={`مشهد ٣٦٠° — قاعة ${pharaoh.name}`} />

      <section className="mt-14">
        <h2 className="mb-6 font-display text-2xl font-bold text-gold-gradient md:text-3xl">
          القطع الأثرية في القاعة
        </h2>
        <div className="grid gap-6">
          {pharaoh.artifacts.map((artifact, i) => (
            <ArtifactRow key={artifact.id} artifact={artifact} index={i} />
          ))}
        </div>
      </section>

      <nav className="mt-14 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-gold/35 bg-card p-5 shadow-relief">
        <Link
          to="/room/$id"
          params={{ id: prev.id }}
          className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-5 py-2.5 text-sm font-bold text-foreground transition hover:bg-gold/20"
        >
          <ArrowRight className="h-4 w-4" />
          قاعة {prev.name}
        </Link>
        <Link to="/" className="text-sm font-semibold text-muted-foreground hover:text-primary">
          كل القاعات
        </Link>
        <Link
          to="/room/$id"
          params={{ id: next.id }}
          className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-sm font-bold text-ink shadow-gold transition hover:brightness-110"
        >
          قاعة {next.name}
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </nav>
    </div>
  );
}
