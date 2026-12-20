import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { toArabicDigits } from "@/data/pharaohs";

export const MUSEUM_EASE = [0.22, 1, 0.36, 1] as const;

export function MuseumReveal({
  children,
  className,
  delay = 0,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: MUSEUM_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollProgressRail({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "100% 50%" }}
      className={cn(
        "pointer-events-none h-[2.5px] w-full bg-gold-gradient opacity-90",
        className,
      )}
    />
  );
}

export function CartoucheDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center gap-3", className)}
    >
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: MUSEUM_EASE }}
        className="h-px w-14 origin-left bg-gradient-to-r from-gold/80 to-transparent sm:w-24"
      />
      <motion.svg
        width="28"
        height="16"
        viewBox="0 0 28 16"
        fill="none"
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15, ease: MUSEUM_EASE }}
        className="shrink-0 text-gold"
      >
        <path
          d="M14 1.5L19.5 8L14 14.5L8.5 8L14 1.5Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle cx="14" cy="8" r="2" fill="currentColor" />
        <circle cx="3" cy="8" r="1.25" fill="currentColor" opacity="0.65" />
        <circle cx="25" cy="8" r="1.25" fill="currentColor" opacity="0.65" />
      </motion.svg>
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: MUSEUM_EASE }}
        className="h-px w-14 origin-right bg-gradient-to-l from-gold/80 to-transparent sm:w-24"
      />
    </div>
  );
}

const MOTES = [
  { right: "10%", top: "72%", size: 4, delay: 0, duration: 9 },
  { right: "22%", top: "82%", size: 3, delay: 1.8, duration: 11 },
  { right: "34%", top: "64%", size: 5, delay: 3.1, duration: 10 },
  { right: "48%", top: "78%", size: 3, delay: 0.9, duration: 12 },
  { right: "62%", top: "68%", size: 4, delay: 2.4, duration: 9.5 },
  { right: "76%", top: "84%", size: 3, delay: 4.2, duration: 11.5 },
  { right: "88%", top: "70%", size: 5, delay: 1.2, duration: 10.5 },
  { right: "16%", top: "48%", size: 2.5, delay: 5.0, duration: 13 },
  { right: "70%", top: "52%", size: 3, delay: 3.6, duration: 12.5 },
  { right: "54%", top: "44%", size: 2.5, delay: 2.1, duration: 14 },
];

export function AmbientGoldMotes({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      {MOTES.map((m, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold-light/70 shadow-[0_0_12px_oklch(0.84_0.11_86/75%)]"
          style={{
            right: m.right,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animation: `sand-drift ${m.duration}s ease-in-out ${m.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function AnimatedCounter({
  value,
  suffix = "",
  arabicDigits = true,
  className,
}: {
  value: number;
  suffix?: string;
  arabicDigits?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const formatted = arabicDigits ? toArabicDigits(display) : String(display);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {formatted}
      {suffix}
    </span>
  );
}

export function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={cn("relative", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-500"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}% ${pos.y}%, oklch(0.84 0.11 86 / 16%), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
  });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="العودة للأعلى"
          initial={{ opacity: 0, scale: 0.75, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 16 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.28, ease: MUSEUM_EASE }}
          className="glass-surface fixed bottom-[92px] left-3.5 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold/45 text-foreground shadow-nav-float transition hover:border-gold md:bottom-6 md:left-6 md:h-12 md:w-12"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="22"
              cy="22"
              r="19.5"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeWidth="2"
            />
            <motion.circle
              cx="22"
              cy="22"
              r="19.5"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>
          <ArrowUp className="relative h-4 w-4 text-primary" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
