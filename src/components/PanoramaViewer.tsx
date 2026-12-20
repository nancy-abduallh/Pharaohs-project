import { useEffect, useRef, useState } from "react";
import {
  Compass,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { toArabicDigits } from "@/data/pharaohs";
import { cn } from "@/lib/utils";

type Props = {
  image: string;
  label?: string;
};

export function PanoramaViewer({ image, label }: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [heading, setHeading] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const autoRef = useRef(true);
  const resetRef = useRef<() => void>(() => {});
  const zoomRef = useRef<(delta: number) => void>(() => {});

  useEffect(() => {
    autoRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const onFsChange = () =>
      setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    setReady(false);
    setError(false);

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import("three");
        if (disposed || !hostRef.current) return;

        const width = Math.max(host.clientWidth, 1);
        const height = Math.max(host.clientHeight, 1);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
          72,
          width / height,
          0.1,
          1000,
        );
        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        host.appendChild(renderer.domElement);

        const loader = new THREE.TextureLoader();
        const texture = loader.load(
          image,
          () => {
            if (!disposed) setReady(true);
          },
          undefined,
          () => {
            if (!disposed) setError(true);
          },
        );
        texture.colorSpace = THREE.SRGBColorSpace;

        const geometry = new THREE.SphereGeometry(500, 64, 40);
        geometry.scale(-1, 1, 1);
        const material = new THREE.MeshBasicMaterial({ map: texture });
        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);

        let lon = 0;
        let lat = 0;
        let targetLon = 0;
        let targetLat = 0;
        let fov = 72;
        let velLon = 0;
        let velLat = 0;
        let dragging = false;
        let px = 0;
        let py = 0;
        let pinchDist: number | null = null;
        let lastHeadingReport = -1;
        let lastTapTime = 0;

        resetRef.current = () => {
          targetLon = 0;
          targetLat = 0;
          velLon = 0;
          velLat = 0;
          fov = 72;
        };

        zoomRef.current = (delta: number) => {
          fov = Math.min(96, Math.max(36, fov + delta));
        };

        const onDown = (x: number, y: number) => {
          dragging = true;
          px = x;
          py = y;
          velLon = 0;
          velLat = 0;
        };
        const onMove = (x: number, y: number) => {
          if (!dragging) return;
          const dx = (x - px) * 0.14;
          const dy = (y - py) * 0.14;
          targetLon -= dx;
          targetLat += dy;
          velLon = -dx;
          velLat = dy;
          px = x;
          py = y;
        };
        const onUp = () => {
          dragging = false;
          pinchDist = null;
        };

        const getTouchDist = (t1: Touch, t2: Touch) =>
          Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

        const md = (e: MouseEvent) => onDown(e.clientX, e.clientY);
        const mm = (e: MouseEvent) => onMove(e.clientX, e.clientY);
        const dbl = () => resetRef.current();

        const ts = (e: TouchEvent) => {
          if (e.touches.length === 2 && e.touches[0] && e.touches[1]) {
            dragging = false;
            pinchDist = getTouchDist(e.touches[0], e.touches[1]);
            return;
          }
          const t = e.touches[0];
          if (!t) return;
          const now = Date.now();
          if (now - lastTapTime < 280) {
            resetRef.current();
          }
          lastTapTime = now;
          onDown(t.clientX, t.clientY);
        };
        const tm = (e: TouchEvent) => {
          if (e.touches.length === 2 && e.touches[0] && e.touches[1]) {
            e.preventDefault();
            const d = getTouchDist(e.touches[0], e.touches[1]);
            if (pinchDist !== null) {
              const delta = (pinchDist - d) * 0.14;
              fov = Math.min(96, Math.max(36, fov + delta));
            }
            pinchDist = d;
            return;
          }
          const t = e.touches[0];
          if (!t) return;
          if (dragging) e.preventDefault();
          onMove(t.clientX, t.clientY);
        };
        const wheel = (e: WheelEvent) => {
          e.preventDefault();
          fov = Math.min(96, Math.max(36, fov + e.deltaY * 0.05));
        };

        const el = renderer.domElement;
        el.addEventListener("mousedown", md);
        el.addEventListener("dblclick", dbl);
        window.addEventListener("mousemove", mm);
        window.addEventListener("mouseup", onUp);
        el.addEventListener("touchstart", ts, { passive: true });
        el.addEventListener("touchmove", tm, { passive: false });
        el.addEventListener("touchend", onUp);
        el.addEventListener("wheel", wheel, { passive: false });

        const updateSize = () => {
          if (!hostRef.current) return;
          const w = Math.max(hostRef.current.clientWidth, 1);
          const h = Math.max(hostRef.current.clientHeight, 1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };

        const ro = new ResizeObserver(updateSize);
        ro.observe(host);

        let raf = 0;
        const render = () => {
          raf = requestAnimationFrame(render);
          if (!dragging) {
            if (Math.abs(velLon) > 0.01 || Math.abs(velLat) > 0.01) {
              targetLon += velLon;
              targetLat += velLat;
              velLon *= 0.92;
              velLat *= 0.92;
            } else if (autoRef.current) {
              targetLon += 0.04;
            }
          }
          targetLat = Math.max(-78, Math.min(78, targetLat));
          lon += (targetLon - lon) * 0.16;
          lat += (targetLat - lat) * 0.16;

          const phi = THREE.MathUtils.degToRad(90 - lat);
          const theta = THREE.MathUtils.degToRad(lon);
          camera.fov += (fov - camera.fov) * 0.12;
          camera.updateProjectionMatrix();
          camera.lookAt(
            500 * Math.sin(phi) * Math.cos(theta),
            500 * Math.cos(phi),
            500 * Math.sin(phi) * Math.sin(theta),
          );
          renderer.render(scene, camera);

          const normalized = ((Math.round(lon) % 360) + 360) % 360;
          if (Math.abs(normalized - lastHeadingReport) >= 3) {
            lastHeadingReport = normalized;
            setHeading(normalized);
          }
        };
        render();

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          window.removeEventListener("mousemove", mm);
          window.removeEventListener("mouseup", onUp);
          el.removeEventListener("mousedown", md);
          el.removeEventListener("dblclick", dbl);
          el.removeEventListener("touchstart", ts);
          el.removeEventListener("touchmove", tm);
          el.removeEventListener("touchend", onUp);
          el.removeEventListener("wheel", wheel);
          geometry.dispose();
          material.dispose();
          texture.dispose();
          renderer.dispose();
          el.remove();
        };
      } catch {
        if (!disposed) setError(true);
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [image]);

  const toggleFullscreen = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen?.();
    } else {
      await frameRef.current?.requestFullscreen?.();
    }
  };

  return (
    <div
      ref={frameRef}
      className={cn(
        "relative overflow-hidden border border-gold/45 bg-obsidian shadow-relief-lg",
        isFullscreen
          ? "rounded-none border-0"
          : "rounded-[24px] md:rounded-[32px]",
      )}
    >
      <div
        ref={hostRef}
        className={cn(
          "w-full cursor-grab bg-obsidian active:cursor-grabbing",
          isFullscreen
            ? "h-screen"
            : "h-[46svh] min-h-[290px] sm:h-[54svh] md:h-[60vh] md:max-h-[580px]",
        )}
      />

      {/* Shimmer loading state */}
      {!ready && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-hidden bg-obsidian">
          <div
            aria-hidden="true"
            className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/10 to-transparent"
            style={{ animation: "skeleton-shimmer 1.8s infinite" }}
          />
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/45 bg-obsidian-soft text-gold-light">
            <Compass
              className="h-6 w-6 animate-spin"
              style={{ animationDuration: "5s" }}
            />
          </span>
          <p className="text-xs font-semibold text-papyrus/80">
            جارٍ تهيئة المشهد البانورامي <bdi dir="ltr">٣٦٠°</bdi>…
          </p>
        </div>
      )}

      {/* WebGL / load error fallback */}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-obsidian p-6 text-center">
          <img
            src={image}
            alt={label ?? "مشهد بانورامي"}
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="glass-obsidian relative max-w-sm rounded-2xl border border-gold/40 p-4">
            <p className="text-sm font-bold text-papyrus">
              عرض ثابت للمشهد البانورامي
            </p>
            <p className="mt-1 text-xs text-papyrus/75">
              متصفحك أو جهازك لا يدعم العرض التفاعلي ثلاثي الأبعاد حاليًا.
            </p>
          </div>
        </div>
      )}

      {/* Atmospheric vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_58%,oklch(0.12_0.02_55/45%)_100%)]" />

      {/* Top HUD */}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
        {label && (
          <span className="glass-obsidian inline-flex max-w-[70%] items-center gap-2 rounded-full border border-gold/40 px-3.5 py-1.5 text-[11px] font-bold text-papyrus sm:text-xs">
            <span className="h-2 w-2 shrink-0 rounded-full bg-gold shadow-[0_0_8px_var(--gold)]" />
            <span className="truncate py-0.5 leading-normal">{label}</span>
          </span>
        )}

        <span
          dir="ltr"
          className="glass-obsidian inline-flex items-center gap-1.5 rounded-full border border-gold/35 px-3 py-1.5 text-[11px] font-bold text-gold-light tabular-nums"
        >
          <Compass
            className="h-3.5 w-3.5 text-gold transition-transform duration-150"
            style={{ transform: `rotate(${heading}deg)` }}
          />
          <span>{toArabicDigits(heading)}°</span>
        </span>
      </div>

      {/* Bottom HUD */}
      <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-2 sm:inset-x-4 sm:bottom-4">
        <p className="glass-obsidian hidden rounded-full border border-gold/25 px-3.5 py-1.5 text-[11px] font-medium text-papyrus/90 sm:block">
          اسحب للتدوير <bdi dir="ltr">٣٦٠°</bdi> · انقر مرتين لإعادة الضبط
        </p>

        <div className="glass-obsidian mx-auto flex items-center gap-1 rounded-full border border-gold/35 p-1 sm:mx-0">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-label={
              autoRotate ? "إيقاف الدوران التلقائي" : "تشغيل الدوران التلقائي"
            }
            className={cn(
              "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition active:scale-90 sm:h-10 sm:w-10",
              autoRotate
                ? "bg-gold-gradient text-ink shadow-gold"
                : "text-papyrus hover:bg-papyrus/15",
            )}
          >
            {autoRotate ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => zoomRef.current(-10)}
            aria-label="تكبير المشهد"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-papyrus transition hover:bg-papyrus/15 active:scale-90 sm:h-10 sm:w-10"
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => zoomRef.current(10)}
            aria-label="تصغير المشهد"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-papyrus transition hover:bg-papyrus/15 active:scale-90 sm:h-10 sm:w-10"
          >
            <ZoomOut className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => resetRef.current()}
            aria-label="إعادة ضبط الزاوية"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-papyrus transition hover:bg-papyrus/15 active:scale-90 sm:h-10 sm:w-10"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "إنهاء ملء الشاشة" : "ملء الشاشة"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-papyrus transition hover:bg-papyrus/15 active:scale-90 sm:h-10 sm:w-10"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <div className="hieroglyph-band pointer-events-none absolute inset-x-0 bottom-0 opacity-70" />
    </div>
  );
}
