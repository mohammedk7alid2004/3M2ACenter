import { useState } from 'react';
import { ArrowRight, Smartphone } from 'lucide-react';
import type { LandingOverviewData, Language } from '@/types/landing';
import { translations } from '@/i18n/translations';
import { PhoneShowcase } from '@/components/PhoneShowcase';
import { BannersSection } from '@/components/BannersSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { AboutAndTeamSection } from '@/components/AboutAndTeamSection';
import { FaqSection } from '@/components/FaqSection';
import { ContactSection } from '@/components/ContactSection';

export function HomePage({
  lang,
  data,
  loading = false,
}: {
  lang: Language;
  data: LandingOverviewData;
  loading?: boolean;
}): JSX.Element {
  const t = translations[lang];
  const [storeNotice, setStoreNotice] = useState(false);

  const links = data.social?.links ?? [];
  const playStoreUrl =
    import.meta.env.VITE_GOOGLE_PLAY_URL ||
    links.find((l) => l.platformName.toLowerCase().includes('play'))?.url ||
    '';
  const appStoreUrl =
    import.meta.env.VITE_APP_STORE_URL ||
    links.find((l) => l.platformName.toLowerCase().includes('app store'))?.url ||
    '';

  const primaryBtn = 'btn bg-primary text-white hover:bg-primary-light';
  const storeInner = (
    <>
      <Smartphone className="size-5 text-butter" />
      <span className="text-start leading-tight">
        <span className="block text-[10px] font-medium uppercase tracking-wider text-white/70">
          {t.hero.googlePlaySmall}
        </span>
        <span className="block text-sm font-bold">{t.hero.googlePlay}</span>
      </span>
    </>
  );

  return (
    <main>
      <section id="download" className="relative overflow-hidden">
        <div className="wrap grid grid-cols-1 items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="eyebrow">{t.hero.badge}</p>

            <h1 className="display mt-5 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.4rem]">
              {t.hero.titleStart}{' '}
              <span className="relative inline-block text-primary">
                {t.hero.titleHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 start-0 h-2.5 w-full text-accent"
                >
                  <path
                    d="M3 9 C 50 2, 95 12, 150 6 S 250 3, 297 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">{t.hero.subtitle}</p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              {playStoreUrl ? (
                <a
                  href={playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primaryBtn}
                >
                  {storeInner}
                </a>
              ) : (
                <button type="button" onClick={() => setStoreNotice(true)} className={primaryBtn}>
                  {storeInner}
                </button>
              )}

              {appStoreUrl ? (
                <a
                  href={appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border-2 border-ink/15 text-ink hover:border-ink/40"
                >
                  <Smartphone className="size-5 text-primary" />
                  <span className="text-start leading-tight">
                    <span className="block text-[10px] font-medium uppercase tracking-wider text-muted">
                      {t.hero.appStoreSmall}
                    </span>
                    <span className="block text-sm font-bold">{t.hero.appStore}</span>
                  </span>
                </a>
              ) : (
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-8 transition hover:text-primary"
                >
                  <span>{t.hero.exploreFeatures}</span>
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </a>
              )}
            </div>

            {storeNotice && (
              <p className="mt-5 max-w-md rounded-2xl bg-butter px-4 py-3 text-sm font-medium text-ink">
                {t.hero.comingSoonNote}
              </p>
            )}

            <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-ink/10 pt-6">
              {t.hero.metrics.map((metric) => (
                <div key={metric.value}>
                  <dt className="display text-3xl text-primary">{metric.value}</dt>
                  <dd className="mt-0.5 text-sm text-muted">{metric.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <PhoneShowcase lang={lang} />
          </div>
        </div>
      </section>

      <BannersSection lang={lang} banners={data.banners} />
      <FeaturesSection lang={lang} />
      <AboutAndTeamSection lang={lang} about={data.about} team={data.team} loading={loading} />
      <FaqSection lang={lang} faqs={data.faqs} />
      <ContactSection lang={lang} settings={data.settings} social={data.social} />
    </main>
  );
}
