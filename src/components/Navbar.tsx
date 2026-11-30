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
    { href: '/#faq', label: t.nav.faq },
    { href: '/privacy-policy', label: t.nav.privacy, isRoute: true },
    { href: '/#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-primary/10 bg-primary/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logoUrl || '/logo-3m2a.svg'}
            alt={brandName}
            className="h-10 w-auto max-w-[120px] object-contain"
          />
          <span className="hidden text-sm font-semibold tracking-wide text-sand/90 sm:inline">
            {brandName}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          {links.map((item) =>
            item.isRoute ? (
              <Link
                key={item.href}
                to={item.href}
                className="text-white/85 transition hover:text-accent"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="text-white/85 transition hover:text-accent"
              >
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 text-xs font-semibold text-white transition hover:bg-white/20"
          >
            <Globe className="size-4 text-accent" />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <a
            href="/#download"
            className="hidden items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-primary transition hover:brightness-105 sm:inline-flex"
          >
            <Smartphone className="size-4" />
            <span>{t.nav.downloadApp}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="grid size-10 place-items-center rounded-xl border border-white/20 bg-white/10 text-white md:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-primary-dark px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            {links.map((item) =>
              item.isRoute ? (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-white/90 hover:bg-white/10"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-white/90 hover:bg-white/10"
                >
                  {item.label}
                </a>
              ),
            )}
            <a
              href="/#download"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-primary"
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
