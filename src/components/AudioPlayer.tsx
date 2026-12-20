import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Headphones, Pause, Play } from "lucide-react";
import { useAppState } from "@/lib/app-state";
import { cn } from "@/lib/utils";

const SPEEDS = [1, 1.25, 1.5] as const;

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec <= 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function AudioPlayer({
  id,
  src,
  title,
  className,
}: {
  id: string;
  src: string;
  title: string;
  className?: string;
}) {
  const ref = useRef<HTMLAudioElement>(null);
  const { activeAudioId, setActiveAudioId } = useAppState();
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  const speed = SPEEDS[speedIdx] ?? 1;

  // Pause automatically if another artifact's audio starts playing
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (activeAudioId !== id && !el.paused) {
      el.pause();
      setPlaying(false);
    }
  }, [activeAudioId, id]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.playbackRate = speed;
  }, [speed]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onLoaded = () => {
      if (Number.isFinite(el.duration)) setDuration(el.duration);
    };
    const onTime = () => {
      setCurrentTime(el.currentTime);
      setProgress(el.duration ? (el.currentTime / el.duration) * 100 : 0);
    };
    const onEnd = () => {
      setPlaying(false);
      setProgress(0);
      setCurrentTime(0);
      setActiveAudioId(null);
    };
    const onError = () => {
      setFailed(true);
      setPlaying(false);
      setActiveAudioId(null);
    };
    const onPause = () => setPlaying(false);
    const onPlay = () => setPlaying(true);

    el.addEventListener("loadedmetadata", onLoaded);
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("ended", onEnd);
    el.addEventListener("error", onError);
    el.addEventListener("pause", onPause);
    el.addEventListener("play", onPlay);
    return () => {
      el.removeEventListener("loadedmetadata", onLoaded);
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("ended", onEnd);
      el.removeEventListener("error", onError);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("play", onPlay);
    };
  }, [setActiveAudioId]);

  const toggle = async () => {
    const el = ref.current;
    if (!el) return;
    setFailed(false);
    if (el.paused) {
      setActiveAudioId(id);
      try {
        await el.play();
        setPlaying(true);
      } catch {
        setFailed(true);
        setPlaying(false);
      }
    } else {
      el.pause();
      setPlaying(false);
      if (activeAudioId === id) setActiveAudioId(null);
    }
  };

  const seek = (pct: number) => {
    const el = ref.current;
    if (!el || !el.duration || !Number.isFinite(el.duration)) return;
    el.currentTime = (pct / 100) * el.duration;
    setProgress(pct);
    setCurrentTime(el.currentTime);
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border transition-colors duration-300",
        playing
          ? "border-gold/70 bg-secondary/85 shadow-gold"
          : "border-gold/30 bg-secondary/50 hover:border-gold/55",
        className,
      )}
    >
      <div className="flex items-center gap-3.5 p-3 sm:p-3.5">
        <div className="relative shrink-0">
          {playing && (
            <span
              aria-hidden="true"
              className="animate-pulse-ring absolute inset-0 rounded-full bg-gold/45"
            />
          )}
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={toggle}
            aria-label={
              playing
                ? `إيقاف التعليق الصوتي: ${title}`
                : `تشغيل التعليق الصوتي: ${title}`
            }
            className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-gold-gradient text-ink shadow-gold transition hover:brightness-105"
          >
            {playing ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="h-5 w-5 translate-x-[1px] fill-current" />
            )}
          </motion.button>
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2 text-xs font-bold text-foreground">
              <Headphones className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="truncate py-0.5 leading-normal sm:hidden">
                الدليل الصوتي
              </span>
              <span className="hidden truncate py-0.5 leading-normal sm:inline">
                الدليل الصوتي — {title}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <div
                aria-hidden="true"
                className="hidden h-3.5 items-end gap-[2.5px] sm:flex"
              >
                {[0, 0.18, 0.36, 0.12, 0.28].map((delay, i) => (
                  <span
                    key={i}
                    className={cn(
                      "w-[2.5px] rounded-full bg-primary transition-all duration-300",
                      playing ? "h-full animate-eq-bar" : "h-1 opacity-40",
                    )}
                    style={
                      playing ? { animationDelay: `${delay}s` } : undefined
                    }
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
                aria-label="تغيير سرعة التشغيل"
                className="cursor-pointer rounded-full border border-gold/40 bg-card/80 px-2 py-0.5 text-[10px] font-bold text-foreground tabular-nums transition hover:border-gold hover:bg-gold/15"
              >
                {speed}x
              </button>
            </div>
          </div>

          <div dir="ltr" className="flex items-center gap-2.5">
            <span className="w-9 shrink-0 text-[10px] font-semibold text-muted-foreground tabular-nums">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={0.1}
              value={progress}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label={`التحكم بموضع الصوت: ${title}`}
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-border accent-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              style={{
                background: `linear-gradient(to right, var(--gold-deep) 0%, var(--gold) ${progress}%, var(--border) ${progress}%, var(--border) 100%)`,
              }}
            />
            <span className="w-9 shrink-0 text-right text-[10px] font-semibold text-muted-foreground tabular-nums">
              {formatTime(duration)}
            </span>
          </div>

          {failed && (
            <p className="mt-1.5 text-[11px] font-medium text-destructive">
              تعذّر تشغيل الملف الصوتي حاليًا — تأكد من الاتصال أو جرّب مجددًا.
            </p>
          )}
        </div>
      </div>

      <audio ref={ref} src={src} preload="metadata" />
    </div>
  );
}
