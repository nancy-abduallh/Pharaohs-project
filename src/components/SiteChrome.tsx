import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Landmark, Menu, X } from "lucide-react";
import { pharaohs } from "@/data/pharaohs";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-gold/40 bg-papyrus/90 shadow-relief backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-gradient text-ink shadow-gold">
            <Landmark className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-bold tracking-widest text-foreground">
            متحف الفراعنة
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link
            to="/"
            className="rounded-full px-4 py-2 text-sm font-semibold text-foreground/80 transition hover:bg-gold/20 hover:text-foreground"
          >
            الرئيسية
          </Link>
          {pharaohs.slice(0, 3).map((p) => (
            <Link
              key={p.id}
              to="/room/$id"
              params={{ id: p.id }}
              className="rounded-full px-4 py-2 text-sm font-semibold text-foreground/80 transition hover:bg-gold/20 hover:text-foreground"
            >
              {p.name}
            </Link>
          ))}
          <Link
            to="/about"
            className="rounded-full px-4 py-2 text-sm font-semibold text-foreground/80 transition hover:bg-gold/20 hover:text-foreground"
          >
            عن المشروع
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="القائمة"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-papyrus/80 text-foreground md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-gold/30 bg-papyrus/95 px-4 pb-4 backdrop-blur md:hidden">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="block py-2.5 text-sm font-semibold text-foreground"
          >
            الرئيسية
          </Link>
          {pharaohs.map((p) => (
            <Link
              key={p.id}
              to="/room/$id"
              params={{ id: p.id }}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm font-semibold text-foreground"
            >
              قاعة {p.name}
            </Link>
          ))}
          <Link
            to="/about"
            onClick={() => setOpen(false)}
            className="block py-2.5 text-sm font-semibold text-foreground"
          >
            عن المشروع
          </Link>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-gold/35 bg-secondary/50">
      <div className="hieroglyph-band" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <h3 className="mb-3 text-xl font-bold text-gold-gradient">متحف الفراعنة الافتراضي</h3>
          <p className="text-sm leading-7 text-muted-foreground">
            مشروع تخرج لطلاب كلية الآثار المصرية، يعرض مجموعة من القطع الأثرية لملوك وملكات مصر
            القديمة في تجربة تفاعلية بزاوية ٣٦٠ درجة، ومتاحة لذوي الإعاقة السمعية.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-foreground">القاعات</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {pharaohs.map((p) => (
              <li key={p.id}>
                <Link
                  to="/room/$id"
                  params={{ id: p.id }}
                  className="transition hover:text-primary"
                >
                  قاعة {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-foreground">إتاحة الوصول</h4>
          <p className="text-sm leading-7 text-muted-foreground">
            كل قطعة أثرية مرفقة بوصف نصي عربي، وتعليق صوتي، وفيديو ترجمة بلغة الإشارة لضمان وصول
            المعرفة للجميع.
          </p>
        </div>
      </div>
      <div className="border-t border-gold/25 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} كلية الآثار المصرية — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
