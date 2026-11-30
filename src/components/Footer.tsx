import { Link } from 'react-router-dom';
import type { Language, SocialLinkDto } from '@/types/landing';
import { translations } from '@/i18n/translations';

export function Footer({
  lang,
  logoUrl,
  brandName,
  socialLinks,
}: {
  lang: Language;
  logoUrl?: string | null;
  brandName: string;
  socialLinks: SocialLinkDto[];
}): JSX.Element {
  const t = translations[lang];

  return (
    <footer className="border-t border-border bg-white text-ink">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="inline-flex items-center rounded-xl bg-primary px-2.5 py-1.5">
              <img
                src={logoUrl || '/logo-3m2a.svg'}
                alt={brandName}
                className="h-7 w-auto max-w-[120px] object-contain"
              />
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-muted sm:text-sm">
              {t.footer.tagline}
            </p>
            {socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {socialLinks.map((link) => (
                  <a
                    key={`${link.platformName}-${link.url}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-border bg-surface px-3 py-1 text-xs font-medium text-ink transition hover:border-primary/40 hover:text-primary"
                  >
                    {link.platformName}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-primary">
              {t.footer.product}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a href="/#features" className="transition hover:text-primary">
                  {t.nav.features}
                </a>
              </li>
              <li>
                <a href="/#about" className="transition hover:text-primary">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="/#team" className="transition hover:text-primary">
                  {t.nav.team}
                </a>
              </li>
              <li>
                <a href="/#faq" className="transition hover:text-primary">
                  {t.nav.faq}
                </a>
              </li>
              <li>
                <a href="/#contact" className="transition hover:text-primary">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-primary">
              {t.footer.legal}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <Link to="/privacy-policy" className="transition hover:text-primary">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition hover:text-primary">
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="transition hover:text-primary">
                  {t.footer.refund}
                </Link>
              </li>
              <li>
                <Link to="/help" className="transition hover:text-primary">
                  {t.footer.help}
                </Link>
              </li>
              <li>
                <Link to="/account-deletion" className="transition hover:text-primary">
                  {t.footer.accountDeletion}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-5 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {brandName}. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-primary">
              {t.footer.privacy}
            </Link>
            <Link to="/terms" className="hover:text-primary">
              {t.footer.terms}
            </Link>
            <Link to="/account-deletion" className="hover:text-primary">
              {t.footer.accountDeletion}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
