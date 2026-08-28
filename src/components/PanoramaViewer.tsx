import { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play, RotateCcw } from "lucide-react";

type Props = {
  image: string;
  label?: string;
};

export function PanoramaViewer({ image, label }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [ready, setReady] = useState(false);
  const autoRef = useRef(true);
  const resetRef = useRef<() => void>(() => {});

  useEffect(() => {
    autoRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const THREE = await import("three");
      if (disposed || !hostRef.current) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        72,
        host.clientWidth / host.clientHeight,
        0.1,
        1000
      );
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(host.clientWidth, host.clientHeight);
      host.appendChild(renderer.domElement);

      const texture = new THREE.TextureLoader().load(image, () => setReady(true));
      texture.colorSpace = THREE.SRGBColorSpace;

      const geometry = new THREE.SphereGeometry(500, 64, 40);
      geometry.scale(-1, 1, 1);
      const material = new THREE.MeshBasicMaterial({ map: texture });
      const sphere = new THREE.Mesh(geometry, material);
      scene.add(sphere);

      let lon = 0;
      let lat = 0;
      let fov = 72;
      let dragging = false;
      let px = 0;
      let py = 0;

      resetRef.current = () => {
        lon = 0;
        lat = 0;
        fov = 72;
      };

      const onDown = (x: number, y: number) => {
        dragging = true;
        px = x;
        py = y;
      };
      const onMove = (x: number, y: number) => {
        if (!dragging) return;
        lon -= (x - px) * 0.12;
        lat += (y - py) * 0.12;
        px = x;
        py = y;
      };
      const onUp = () => {
        dragging = false;
      };

      const md = (e: MouseEvent) => onDown(e.clientX, e.clientY);
      const mm = (e: MouseEvent) => onMove(e.clientX, e.clientY);
      const ts = (e: TouchEvent) => {
        const t = e.touches[0];
        if (t) onDown(t.clientX, t.clientY);
      };
      const tm = (e: TouchEvent) => {
        const t = e.touches[0];
        if (!t) return;
        if (dragging) e.preventDefault();
        onMove(t.clientX, t.clientY);
      };
      const wheel = (e: WheelEvent) => {
        e.preventDefault();
        fov = Math.min(95, Math.max(35, fov + e.deltaY * 0.05));
      };

      const el = renderer.domElement;
      el.addEventListener("mousedown", md);
      window.addEventListener("mousemove", mm);
      window.addEventListener("mouseup", onUp);
      el.addEventListener("touchstart", ts, { passive: true });
      el.addEventListener("touchmove", tm, { passive: false });
      el.addEventListener("touchend", onUp);
      el.addEventListener("wheel", wheel, { passive: false });

      const onResize = () => {
        if (!hostRef.current) return;
        camera.aspect = hostRef.current.clientWidth / hostRef.current.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(hostRef.current.clientWidth, hostRef.current.clientHeight);
      };
      window.addEventListener("resize", onResize);

      let raf = 0;
      const render = () => {
        raf = requestAnimationFrame(render);
        if (!dragging && autoRef.current) lon += 0.045;
        lat = Math.max(-80, Math.min(80, lat));
        const phi = THREE.MathUtils.degToRad(90 - lat);
        const theta = THREE.MathUtils.degToRad(lon);
        camera.fov += (fov - camera.fov) * 0.1;
        camera.updateProjectionMatrix();
        camera.lookAt(
          500 * Math.sin(phi) * Math.cos(theta),
          500 * Math.cos(phi),
          500 * Math.sin(phi) * Math.sin(theta)
        );
        renderer.render(scene, camera);
      };
      render();

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("mousemove", mm);
        window.removeEventListener("mouseup", onUp);
        el.removeEventListener("mousedown", md);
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
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [image]);

  const fullscreen = () => {
    hostRef.current?.parentElement?.requestFullscreen?.();
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-gold/40 shadow-relief">
      <div
        ref={hostRef}
        className="h-[52vh] min-h-[300px] w-full cursor-grab active:cursor-grabbing bg-secondary"
      />

      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center bg-secondary/80 text-sm text-muted-foreground">
          جارٍ تحميل المشهد البانورامي…
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,transparent_55%,oklch(0.3_0.04_65/45%)_100%)]" />

      {label && (
        <span className="absolute top-4 right-4 rounded-full border border-gold/50 bg-papyrus/85 px-4 py-1.5 text-xs font-semibold text-foreground backdrop-blur">
          {label}
        </span>
      )}

      <div className="absolute bottom-4 left-4 flex gap-2">
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          aria-label={autoRotate ? "إيقاف الدوران" : "تشغيل الدوران"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-papyrus/85 text-foreground backdrop-blur transition hover:bg-gold/30"
        >
          {autoRotate ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={() => resetRef.current()}
          aria-label="إعادة الضبط"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-papyrus/85 text-foreground backdrop-blur transition hover:bg-gold/30"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={fullscreen}
          aria-label="ملء الشاشة"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-papyrus/85 text-foreground backdrop-blur transition hover:bg-gold/30"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>

      <p className="absolute bottom-5 right-4 text-[11px] text-papyrus/90 drop-shadow">
        اسحب للتدوير ٣٦٠° · استخدم عجلة الماوس للتقريب
      </p>
    </div>
  );
}
