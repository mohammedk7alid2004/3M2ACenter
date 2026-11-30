import { useState } from 'react';
import { ArrowRight, CheckCircle2, Smartphone } from 'lucide-react';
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
}: {
  lang: Language;
  data: LandingOverviewData;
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

  return (
    <main>
      <section
        id="download"
        className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary-dark py-16 text-white sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-accent">
              <CheckCircle2 className="size-4" />
              <span>{t.hero.badge}</span>
            </span>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              {t.hero.titleStart}{' '}
              <span className="text-accent">{t.hero.titleHighlight}</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-sand/90 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              {playStoreUrl ? (
                <a
                  href={playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl bg-accent px-5 py-3 text-primary shadow-glow transition hover:brightness-105"
                >
                  <Smartphone className="size-6" />
                  <span className="text-start leading-tight">
                    <span className="block text-[10px] font-semibold opacity-80">
                      {t.hero.googlePlaySmall}
                    </span>
                    <span className="block text-base font-extrabold">{t.hero.googlePlay}</span>
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setStoreNotice(true)}
                  className="inline-flex items-center gap-3 rounded-2xl bg-accent px-5 py-3 text-primary shadow-glow transition hover:brightness-105"
                >
                  <Smartphone className="size-6" />
                  <span className="text-start leading-tight">
                    <span className="block text-[10px] font-semibold opacity-80">
                      {t.hero.googlePlaySmall}
                    </span>
                    <span className="block text-base font-extrabold">{t.hero.googlePlay}</span>
                  </span>
                </button>
              )}

              {appStoreUrl ? (
                <a
                  href={appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-white transition hover:bg-white/20"
                >
                  <Smartphone className="size-6 text-accent" />
                  <span className="text-start leading-tight">
                    <span className="block text-[10px] font-medium text-sand/85">
                      {t.hero.appStoreSmall}
                    </span>
                    <span className="block text-base font-bold">{t.hero.appStore}</span>
                  </span>
                </a>
              ) : (
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <span>{t.hero.exploreFeatures}</span>
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </a>
              )}
            </div>

            {storeNotice && (
              <p className="rounded-xl border border-accent/40 bg-accent/15 px-4 py-2.5 text-xs font-medium text-sand">
                {t.hero.comingSoonNote}
              </p>
            )}

            <div className="grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6">
              {t.hero.metrics.map((metric) => (
                <div key={metric.value}>
                  <p className="text-xl font-extrabold text-accent sm:text-2xl">{metric.value}</p>
                  <p className="mt-0.5 text-xs text-sand/80">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <PhoneShowcase lang={lang} />
          </div>
        </div>
      </section>

      <BannersSection lang={lang} banners={data.banners} />
      <FeaturesSection lang={lang} />
      <AboutAndTeamSection lang={lang} about={data.about} team={data.team} />
      <FaqSection lang={lang} faqs={data.faqs} />
      <ContactSection lang={lang} settings={data.settings} social={data.social} />
    </main>
  );
}
