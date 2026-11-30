import {
  BellRing,
  BookOpenCheck,
  CalendarDays,
  QrCode,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import type { Language } from '@/types/landing';
import { translations } from '@/i18n/translations';

const FEATURE_ICONS = [
  QrCode,
  CalendarDays,
  BookOpenCheck,
  BellRing,
  UserCheck,
  ShieldCheck,
] as const;

export function FeaturesSection({ lang }: { lang: Language }): JSX.Element {
  const t = translations[lang];

  return (
    <>
      <section id="features" className="space-y-6">
        <div className="mx-auto max-w-2xl space-y-2 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold text-primary">
            {t.features.eyebrow}
          </span>
          <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">{t.features.title}</h2>
          <p className="text-sm text-muted sm:text-base">{t.features.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((item, idx) => {
            const FeatureIcon = FEATURE_ICONS[idx] ?? QrCode;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-border bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-soft"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                  <FeatureIcon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-gradient-to-br from-white via-white to-sand/30 p-6 shadow-sm sm:p-8">
        <div className="space-y-1.5 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold text-primary">
            {t.steps.eyebrow}
          </span>
          <h2 className="text-xl font-extrabold text-ink sm:text-2xl">{t.steps.title}</h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.steps.items.map((step) => (
            <div
              key={step.step}
              className="rounded-2xl border border-border bg-white p-5 shadow-sm"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-primary text-xs font-extrabold text-accent">
                {step.step}
              </span>
              <h3 className="mt-3.5 text-base font-bold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
