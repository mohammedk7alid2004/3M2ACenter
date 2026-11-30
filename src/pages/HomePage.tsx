import { useState } from 'react';
import { ArrowRight, BellRing, BookOpenCheck, QrCode, Smartphone } from 'lucide-react';
import type { LandingOverviewData, Language } from '@/types/landing';
import { translations } from '@/i18n/translations';
import { PhoneShowcase } from '@/components/PhoneShowcase';
import { BannersSection } from '@/components/BannersSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { AboutAndTeamSection } from '@/components/AboutAndTeamSection';
import { FaqSection } from '@/components/FaqSection';
import { ContactSection } from '@/components/ContactSection';

const METRIC_ICONS = [QrCode, BookOpenCheck, BellRing] as const;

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

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-8 sm:px-6 sm:py-10">
      <section
        id="download"
        className="relative overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-10"
      >
        <div className="pointer-events-none absolute -top-24 end-0 size-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 start-1/3 size-64 rounded-full bg-accent/15 blur-3xl" />

        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-primary">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{t.hero.badge}</span>
            </span>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {t.hero.titleStart}{' '}
              <span className="text-primary underline decoration-accent/60 decoration-4 underline-offset-4">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {playStoreUrl ? (
                <a
                  href={playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl bg-primary px-5 py-3 text-white shadow-sm transition hover:bg-primary-light"
                >
                  <Smartphone className="size-5 text-accent" />
                  <span className="text-start leading-tight">
                    <span className="block text-[10px] font-medium text-white/80">
                      {t.hero.googlePlaySmall}
                    </span>
                    <span className="block text-sm font-bold">{t.hero.googlePlay}</span>
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setStoreNotice(true)}
                  className="inline-flex items-center gap-3 rounded-xl bg-primary px-5 py-3 text-white shadow-sm transition hover:bg-primary-light"
                >
                  <Smartphone className="size-5 text-accent" />
                  <span className="text-start leading-tight">
                    <span className="block text-[10px] font-medium text-white/80">
                      {t.hero.googlePlaySmall}
                    </span>
                    <span className="block text-sm font-bold">{t.hero.googlePlay}</span>
                  </span>
                </button>
              )}

              {appStoreUrl ? (
                <a
                  href={appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl border border-border bg-surface px-5 py-3 text-ink transition hover:border-primary/40"
                >
                  <Smartphone className="size-5 text-primary" />
                  <span className="text-start leading-tight">
                    <span className="block text-[10px] font-medium text-muted">
                      {t.hero.appStoreSmall}
                    </span>
                    <span className="block text-sm font-bold">{t.hero.appStore}</span>
                  </span>
                </a>
              ) : (
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-primary transition hover:border-primary/40 hover:bg-primary/5"
                >
                  <span>{t.hero.exploreFeatures}</span>
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </a>
              )}
            </div>

            {storeNotice && (
              <p className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-2.5 text-xs font-medium text-ink">
                {t.hero.comingSoonNote}
              </p>
            )}

            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
              {t.hero.metrics.map((metric, idx) => {
                const MetricIcon = METRIC_ICONS[idx] ?? QrCode;
                return (
                  <div
                    key={metric.value}
                    className="flex items-center gap-3 rounded-xl border border-border bg-surface/90 px-3.5 py-3"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                      <MetricIcon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-primary">{metric.value}</p>
                      <p className="truncate text-[11px] font-medium text-muted">{metric.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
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
