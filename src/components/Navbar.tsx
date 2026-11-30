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
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 text-ink backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center rounded-xl bg-primary px-2.5 py-1.5"
          aria-label={brandName}
        >
          <img
            src={logoUrl || '/logo-3m2a.svg'}
            alt={brandName}
            className="h-7 w-auto max-w-[120px] object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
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
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-surface px-3 text-xs font-semibold text-ink transition hover:border-primary/40 hover:text-primary"
          >
            <Globe className="size-4 text-primary" />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <a
            href="/#download"
            className="hidden h-9 items-center gap-2 rounded-xl bg-primary px-3.5 text-xs font-semibold text-white transition hover:bg-primary-light sm:inline-flex"
          >
            <Smartphone className="size-4" />
            <span>{t.nav.downloadApp}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="grid size-9 place-items-center rounded-xl border border-border bg-surface text-ink md:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-white px-4 py-4 md:hidden">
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
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white"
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
