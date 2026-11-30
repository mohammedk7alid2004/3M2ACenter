import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Menu, Smartphone, X } from 'lucide-react';
import type { Language } from '@/types/landing';
import { translations } from '@/i18n/translations';

export function Navbar({
  lang,
  onToggleLang,
  logoUrl,
  brandName,
}: {
  lang: Language;
  onToggleLang: () => void;
  logoUrl?: string | null;
  brandName: string;
}): JSX.Element {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = translations[lang];

  const links = [
    { href: '/#features', label: t.nav.features },
    { href: '/#about', label: t.nav.about },
    { href: '/#team', label: t.nav.team },
    { href: '/#faq', label: t.nav.faq },
    { href: '/privacy-policy', label: t.nav.privacy, isRoute: true },
    { href: '/#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-surface/90 text-ink backdrop-blur">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center rounded-full bg-primary px-4 py-2"
          aria-label={brandName}
        >
          <img
            src={logoUrl || '/logo-3m2a.svg'}
            alt={brandName}
            className="h-7 w-auto max-w-[120px] object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          {links.map((item) =>
            item.isRoute ? (
              <Link
                key={item.href}
                to={item.href}
                className="text-muted transition hover:text-primary"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="text-muted transition hover:text-primary"
              >
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-ink transition hover:bg-sand"
          >
            <Globe className="size-4 text-primary" />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <a
            href="/#download"
            className="hidden h-10 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white transition hover:bg-[#c4552d] sm:inline-flex"
          >
            <Smartphone className="size-4" />
            <span>{t.nav.downloadApp}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="grid size-10 place-items-center rounded-full bg-sand text-ink md:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-surface px-5 py-5 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            {links.map((item) =>
              item.isRoute ? (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-muted transition hover:text-primary"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-muted transition hover:text-primary"
                >
                  {item.label}
                </a>
              ),
            )}
            <a
              href="/#download"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-white"
            >
              <Smartphone className="size-4" />
              <span>{t.nav.downloadApp}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
