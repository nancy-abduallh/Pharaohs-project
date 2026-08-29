import { useRef, useState } from "react";
import { motion } from "motion/react";
import { HandHelping, Volume2, VolumeX } from "lucide-react";
import type { Artifact } from "@/data/pharaohs";
import { AudioPlayer } from "@/components/AudioPlayer";
import { ImageLightbox } from "@/components/ImageLightbox";

export function ArtifactRow({
  artifact,
  index,
}: {
  artifact: Artifact;
  index: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      className="grid gap-6 rounded-3xl border border-gold/35 bg-card p-5 shadow-relief md:p-6 lg:grid-cols-[280px_1fr_200px]"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-gold/30 lg:aspect-auto lg:h-full lg:min-h-[220px]">
        <ImageLightbox
          src={artifact.image}
          alt={artifact.name}
          imageClassName="transition-transform duration-700 group-hover:scale-105"
        />
        <div className="hieroglyph-band pointer-events-none absolute inset-x-0 bottom-0" />
      </div>

      <div className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center gap-3">
          <h3 className="text-2xl font-bold text-gold-gradient">
            {artifact.name}
          </h3>
          <span className="rounded-full border border-gold/40 bg-secondary px-3 py-1 text-[11px] text-secondary-foreground">
            {artifact.material}
          </span>
        </div>
        <p className="mb-4 text-[15px] leading-8 text-foreground/85">
          {artifact.description}
        </p>
        <AudioPlayer src={artifact.audio} title={artifact.name} />
      </div>

      <div className="lg:justify-self-end">
        <div className="relative w-full overflow-hidden rounded-2xl border border-gold/40 bg-secondary/70 lg:w-[200px]">
          <video
            ref={videoRef}
            src={artifact.signVideo}
            className="aspect-9/16 w-full object-cover"
            playsInline
            loop
            muted
            autoPlay
            preload="metadata"
          />
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "تشغيل صوت الفيديو" : "كتم صوت الفيديو"}
            className="absolute bottom-2 left-2 flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-papyrus/85 text-foreground backdrop-blur transition hover:bg-gold/30"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
        </div>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
          <HandHelping className="h-3.5 w-3.5 text-primary" />
          ترجمة بلغة الإشارة
        </p>
      </div>
    </motion.article>
  );
}