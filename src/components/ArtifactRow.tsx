import { useRef, useState } from "react";
import { motion } from "motion/react";
import {
  HandHelping,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { toArabicDigits, type Artifact } from "@/data/pharaohs";
import { AudioPlayer } from "@/components/AudioPlayer";
import { ImageLightbox } from "@/components/ImageLightbox";
import { MUSEUM_EASE, SpotlightCard } from "@/components/MotionPrimitives";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

export function ArtifactRow({
  artifact,
  index,
}: {
  artifact: Artifact;
  index: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [signDialogOpen, setSignDialogOpen] = useState(false);
  const [signDrawerOpen, setSignDrawerOpen] = useState(false);

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <motion.article
      id={`artifact-${artifact.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.45,
        delay: (index % 3) * 0.04,
        ease: MUSEUM_EASE,
      }}
      className="scroll-mt-36"
    >
      <SpotlightCard className="overflow-hidden rounded-[26px] border border-gold/35 bg-card shadow-relief transition-all duration-500 hover:border-gold/60 hover:shadow-relief-lg md:rounded-[30px]">
        {/* Top catalog strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/20 bg-secondary/45 px-5 py-2.5 text-[11px]">
          <div className="flex items-center gap-2.5 font-bold">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-gold-gradient px-1.5 text-[11px] font-extrabold text-ink">
              {toArabicDigits(index + 1)}
            </span>
            <span className="text-foreground">{artifact.category}</span>
          </div>
          <span
            dir="ltr"
            className="rounded-full border border-gold/30 bg-card/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground"
          >
            {artifact.catalogCode}
          </span>
        </div>

        <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[310px_1fr_210px] lg:items-stretch">
          {/* Artifact Photography */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold/30 bg-obsidian/5 sm:aspect-[16/10] lg:aspect-auto lg:min-h-[260px]">
            <ImageLightbox
              src={artifact.image}
              alt={artifact.name}
              caption={artifact.name}
              subtitle={`${artifact.category} · ${artifact.material}`}
              objectPosition={artifact.imagePosition ?? "50% 25%"}
            />
            <div className="hieroglyph-band pointer-events-none absolute inset-x-0 bottom-0 opacity-65" />
          </div>

          {/* Editorial Description & Audio Guide */}
          <div className="flex min-w-0 flex-col justify-between gap-5">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className="hidden h-7 w-1 rounded-full bg-gold-gradient sm:inline-block" />
                <h3 className="font-display text-2xl font-bold text-bronze-gradient sm:text-3xl">
                  {artifact.name}
                </h3>
              </div>

              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-secondary/75 px-3 py-1 text-[11px] font-semibold text-secondary-foreground">
                المادة: {artifact.material}
              </span>

              <p className="text-[14.5px] leading-8 text-foreground/85 sm:text-[15.5px] sm:leading-9">
                {artifact.description}
              </p>
            </div>

            <div className="space-y-3">
              <AudioPlayer
                id={artifact.id}
                src={artifact.audio}
                title={artifact.name}
              />

              {/* Compact Mobile Sign Language Card (opens full native drawer) */}
              <div className="flex items-center gap-3 rounded-2xl border border-gold/30 bg-obsidian/5 p-2.5 dark:bg-obsidian/45 lg:hidden">
                <button
                  type="button"
                  onClick={() => setSignDrawerOpen(true)}
                  className="relative h-16 w-12 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-gold/40 bg-obsidian active:scale-95"
                  aria-label={`فتح ترجمة لغة الإشارة: ${artifact.name}`}
                >
                  <video
                    src={artifact.signVideo}
                    className="h-full w-full object-cover"
                    playsInline
                    loop
                    muted
                    autoPlay
                    preload="metadata"
                  />
                </button>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                    <HandHelping className="h-3.5 w-3.5 shrink-0 text-primary" />
                    ترجمة بلغة الإشارة
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                    عرض المترجم بحجم كامل وواضح
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSignDrawerOpen(true)}
                  className="shrink-0 cursor-pointer rounded-full bg-gold-gradient px-3.5 py-2 text-[11px] font-bold text-ink shadow-gold transition active:scale-95"
                >
                  فتح المترجم
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Sign Language Vertical Plate */}
          <div className="hidden flex-col justify-between lg:flex">
            <div className="group/sign relative flex-1 overflow-hidden rounded-2xl border border-gold/40 bg-obsidian shadow-sm">
              <video
                ref={videoRef}
                src={artifact.signVideo}
                className="h-full min-h-[260px] w-full object-cover"
                playsInline
                loop
                muted
                autoPlay
                preload="metadata"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-obsidian/70 to-transparent p-2.5">
                <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-obsidian/60 px-2 py-0.5 text-[10px] font-bold text-gold-light backdrop-blur">
                  <HandHelping className="h-3 w-3" />
                  لغة الإشارة
                </span>
              </div>

              <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={paused ? "تشغيل فيديو الإشارة" : "إيقاف مؤقت"}
                    className="glass-obsidian flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gold/45 text-papyrus transition hover:bg-gold/30"
                  >
                    {paused ? (
                      <Play className="h-3.5 w-3.5" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={muted ? "تشغيل صوت الفيديو" : "كتم صوت الفيديو"}
                    className="glass-obsidian flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gold/45 text-papyrus transition hover:bg-gold/30"
                  >
                    {muted ? (
                      <VolumeX className="h-3.5 w-3.5" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSignDialogOpen(true)}
                  aria-label="تكبير مترجم لغة الإشارة"
                  className="glass-obsidian flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gold/45 text-gold-light transition hover:bg-gold/30"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Desktop Expand Sign Language Dialog */}
      <Dialog open={signDialogOpen} onOpenChange={setSignDialogOpen}>
        <DialogContent
          showCloseButton={false}
          className="w-[min(92vw,420px)] max-w-none border-none bg-transparent p-0 shadow-none"
        >
          <DialogTitle className="sr-only">
            ترجمة بلغة الإشارة — {artifact.name}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {artifact.description}
          </DialogDescription>
          <div className="overflow-hidden rounded-[26px] border border-gold/50 bg-obsidian shadow-relief-lg">
            <div className="flex items-center justify-between border-b border-gold/25 px-4 py-3 text-papyrus">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-xs font-bold text-gold-light">
                  <HandHelping className="h-3.5 w-3.5" />
                  ترجمة بلغة الإشارة
                </p>
                <p className="truncate py-0.5 font-display text-base leading-relaxed font-bold">
                  {artifact.name}
                </p>
              </div>
              <DialogClose
                aria-label="إغلاق"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gold/40 bg-papyrus/10 text-papyrus hover:bg-gold/25"
              >
                <X className="h-4 w-4" />
              </DialogClose>
            </div>
            <video
              src={artifact.signVideo}
              className="aspect-[9/16] max-h-[72svh] w-full bg-obsidian object-cover"
              playsInline
              loop
              controls
              autoPlay
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Mobile Native Bottom Sheet for Sign Language Interpreter */}
      <Drawer open={signDrawerOpen} onOpenChange={setSignDrawerOpen}>
        <DrawerContent className="max-h-[92svh] border-t border-gold/45 bg-card/98 backdrop-blur-xl lg:hidden">
          <DrawerHeader className="flex flex-row items-center justify-between border-b border-gold/20 px-5 py-3 text-right">
            <div className="min-w-0">
              <DrawerTitle className="flex items-center gap-1.5 font-display text-lg leading-relaxed font-bold text-foreground">
                <HandHelping className="h-4 w-4 text-primary" />
                لغة الإشارة — {artifact.name}
              </DrawerTitle>
              <DrawerDescription className="truncate text-xs leading-normal text-muted-foreground">
                {artifact.category} · {artifact.material}
              </DrawerDescription>
            </div>
            <DrawerClose asChild>
              <button
                type="button"
                onClick={() => setSignDrawerOpen(false)}
                aria-label="إغلاق"
                className="relative z-10 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gold/35 bg-secondary text-foreground active:scale-90"
              >
                <X className="h-4 w-4" />
              </button>
            </DrawerClose>
          </DrawerHeader>

          <div className="overflow-y-auto px-4 pt-3 pb-8">
            <div className="mx-auto max-w-[320px] overflow-hidden rounded-2xl border border-gold/45 bg-obsidian shadow-relief">
              <video
                src={artifact.signVideo}
                className="aspect-[9/16] max-h-[54svh] w-full object-cover"
                playsInline
                loop
                controls
                autoPlay
              />
            </div>
            <p className="mt-4 text-sm leading-8 text-foreground/85">
              {artifact.description}
            </p>
          </div>
        </DrawerContent>
      </Drawer>
    </motion.article>
  );
}
