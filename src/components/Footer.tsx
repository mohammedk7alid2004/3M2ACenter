import { Link } from 'react-router-dom';
import type { Language } from '@/types/landing';
import { translations } from '@/i18n/translations';

export function Footer({
  lang,
  logoUrl,
  brandName,
}: {
  lang: Language;
  logoUrl?: string | null;
  brandName: string;
}): JSX.Element {
  const t = translations[lang];

  return (
    <footer className="bg-ink text-surface">
      <div className="wrap py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-6">
            <div className="inline-flex items-center rounded-full bg-primary px-4 py-2">
              <img
                src={logoUrl || '/logo-3m2a.svg'}
                alt={brandName}
                className="h-7 w-auto max-w-[120px] object-contain"
              />
            </div>
            <p className="max-w-sm text-base leading-relaxed text-surface/70">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-butter">
              {t.footer.product}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-surface/75">
              <li>
                <a href="/#features" className="transition hover:text-white">
                  {t.nav.features}
                </a>
              </li>
              <li>
                <a href="/#about" className="transition hover:text-white">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="/#team" className="transition hover:text-white">
                  {t.nav.team}
                </a>
              </li>
              <li>
                <a href="/#faq" className="transition hover:text-white">
                  {t.nav.faq}
                </a>
              </li>
              <li>
                <a href="/#contact" className="transition hover:text-white">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-butter">
              {t.footer.legal}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-surface/75">
              <li>
                <Link to="/privacy-policy" className="transition hover:text-white">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition hover:text-white">
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="transition hover:text-white">
                  {t.footer.refund}
                </Link>
              </li>
              <li>
                <Link to="/help" className="transition hover:text-white">
                  {t.footer.help}
                </Link>
              </li>
              <li>
                <Link to="/account-deletion" className="transition hover:text-white">
                  {t.footer.accountDeletion}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-surface/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {brandName}. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white">
              {t.footer.privacy}
            </Link>
            <Link to="/terms" className="hover:text-white">
              {t.footer.terms}
            </Link>
            <Link to="/account-deletion" className="hover:text-white">
              {t.footer.accountDeletion}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
