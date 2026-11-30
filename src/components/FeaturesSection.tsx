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
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            {t.features.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">{t.features.title}</h2>
          <p className="mt-3 text-base text-muted">{t.features.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((item, idx) => {
            const FeatureIcon = FEATURE_ICONS[idx] ?? QrCode;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-primary/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-primary/25 hover:shadow-soft"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <FeatureIcon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-sand/45 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold text-primary">
              {t.steps.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-ink sm:text-3xl">{t.steps.title}</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.steps.items.map((step) => (
              <div
                key={step.step}
                className="relative rounded-3xl border border-primary/10 bg-white p-7 shadow-sm"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-primary text-sm font-extrabold text-accent">
                  {step.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
