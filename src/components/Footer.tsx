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
    <footer className="bg-primary-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center">
              <img
                src={logoUrl || '/logo-3m2a.svg'}
                alt={brandName}
                className="h-11 w-auto max-w-[140px] object-contain"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-sand/80">{t.footer.tagline}</p>
            {socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {socialLinks.map((link) => (
                  <a
                    key={`${link.platformName}-${link.url}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-sand transition hover:border-accent hover:text-accent"
                  >
                    {link.platformName}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
              {t.footer.product}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand/85">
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

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
              {t.footer.legal}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand/85">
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

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-sand/70 sm:flex-row">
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
