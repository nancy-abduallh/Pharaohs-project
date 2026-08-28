import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";

export function AudioPlayer({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onTime = () =>
      setProgress(el.duration ? (el.currentTime / el.duration) * 100 : 0);
    const onEnd = () => {
      setPlaying(false);
      setProgress(0);
    };
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("ended", onEnd);
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("ended", onEnd);
    };
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gold/40 bg-secondary/60 px-4 py-3">
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `إيقاف التعليق الصوتي: ${title}` : `تشغيل التعليق الصوتي: ${title}`}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-ink shadow-gold transition hover:scale-105"
      >
        {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
      </button>

      <div className="min-w-0 flex-1">
        <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-secondary-foreground">
          <Volume2 className="h-3.5 w-3.5 text-primary" />
          <span className="truncate">تعليق صوتي — {title}</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-gold-gradient transition-[width] duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <audio ref={ref} src={src} preload="none" />
    </div>
  );
}
