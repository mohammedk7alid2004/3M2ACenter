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
      <section id="features" className="space-y-5">
        <div className="max-w-2xl space-y-2">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {t.features.eyebrow}
          </span>
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">{t.features.title}</h2>
          <p className="text-sm text-muted sm:text-base">{t.features.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((item, idx) => {
            const FeatureIcon = FEATURE_ICONS[idx] ?? QrCode;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-white p-5 transition hover:border-primary/40"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <FeatureIcon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
        <div className="space-y-2">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {t.steps.eyebrow}
          </span>
          <h2 className="text-xl font-bold text-ink sm:text-2xl">{t.steps.title}</h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.steps.items.map((step) => (
            <div key={step.step} className="rounded-xl border border-border bg-surface p-5">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary text-xs font-bold text-white">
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
