import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { MotionConfig, motion } from "motion/react";
import { ArrowRight, Compass, RefreshCw } from "lucide-react";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { HallsDrawer } from "@/components/HallsDrawer";
import { MUSEUM_EASE, ScrollToTopButton } from "@/components/MotionPrimitives";
import { AppStateProvider } from "@/lib/app-state";

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('pharaohs-theme');if(t==='dark'){document.documentElement.classList.add('dark');var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#1f1b16');}}catch(e){}})();`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-[80svh] items-center justify-center px-4 pt-20 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: MUSEUM_EASE }}
        className="max-w-md rounded-3xl border border-gold/40 bg-card p-8 text-center shadow-relief"
      >
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-ink shadow-gold">
          <Compass className="h-7 w-7" />
        </span>
        <p className="font-display text-6xl font-bold text-bronze-gradient">
          ٤٠٤
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-foreground">
          القاعة غير موجودة
        </h1>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          الصفحة أو القاعة التي تبحث عنها غير متاحة أو تم نقلها. يمكنك العودة
          إلى بهو المتحف الرئيسي.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-2.5 text-sm font-bold text-ink shadow-gold transition hover:brightness-105"
          >
            <ArrowRight className="h-4 w-4" />
            العودة للرئيسية
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

function ErrorComponent({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-[80svh] items-center justify-center px-4 pt-20 pb-24">
      <div className="max-w-md rounded-3xl border border-gold/40 bg-card p-8 text-center shadow-relief">
        <h1 className="font-display text-2xl font-bold text-foreground">
          تعذّر تحميل هذه الصفحة
        </h1>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          حدث خطأ غير متوقع أثناء عرض المحتوى. يمكنك إعادة المحاولة أو العودة
          إلى الرئيسية.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-sm font-bold text-ink shadow-gold transition hover:brightness-105"
          >
            <RefreshCw className="h-4 w-4" />
            إعادة المحاولة
          </button>

          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-gold/40 bg-secondary px-5 py-2.5 text-sm font-bold text-foreground transition hover:bg-gold/15"
          >
            الرئيسية
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1, viewport-fit=cover",
        },
        { name: "theme-color", content: "#f7f1e6" },
        { name: "apple-mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-status-bar-style", content: "default" },
        { name: "author", content: "كلية الآثار المصرية" },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "ar_EG" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cairo:wght@300;400;500;600;700;800&display=swap",
        },
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
        {
          rel: "icon",
          href: "/favicon-32x32.png",
          type: "image/png",
          sizes: "32x32",
        },
        {
          rel: "icon",
          href: "/favicon-16x16.png",
          type: "image/png",
          sizes: "16x16",
        },
        {
          rel: "apple-touch-icon",
          href: "/apple-touch-icon.png",
          sizes: "180x180",
        },
        { rel: "manifest", href: "/site.webmanifest" },
      ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <AppStateProvider>
          <SiteHeader />
          <motion.main
            key={pathname}
            initial={{ opacity: 0.96 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22, ease: MUSEUM_EASE }}
            className="min-h-screen"
          >
            {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
            <Outlet />
          </motion.main>
          <SiteFooter />
          <MobileBottomNav />
          <HallsDrawer />
          <ScrollToTopButton />
        </AppStateProvider>
      </MotionConfig>
    </QueryClientProvider>
  );
}
