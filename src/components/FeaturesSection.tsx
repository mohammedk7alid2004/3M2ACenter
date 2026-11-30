import type { Language } from '@/types/landing';
import { translations } from '@/i18n/translations';

export function FeaturesSection({ lang }: { lang: Language }): JSX.Element {
  const t = translations[lang];

  return (
    <>
      <section id="features" className="bg-card py-20 sm:py-28">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">{t.features.eyebrow}</p>
              <h2 className="display mt-4 text-4xl leading-[1.1] sm:text-5xl">
                {t.features.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted">{t.features.subtitle}</p>
            </div>
          </div>

          <ol className="lg:col-span-8">
            {t.features.items.map((item, idx) => (
              <li
                key={item.title}
                className="grid grid-cols-[3.2rem_1fr] gap-x-4 border-t border-ink/10 py-7 first:border-t-0 first:pt-0 sm:grid-cols-[4.5rem_1fr]"
              >
                <span className="display text-3xl text-accent sm:text-4xl">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="wrap">
          <p className="eyebrow">{t.steps.eyebrow}</p>
          <h2 className="display mt-4 max-w-xl text-4xl leading-[1.1] sm:text-5xl">
            {t.steps.title}
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {t.steps.items.map((step, idx) => (
              <div
                key={step.step}
                className={`relative rounded-[2rem] p-7 pt-9 ${
                  ['bg-butter/70', 'bg-sage/80', 'bg-sand'][idx % 3]
                } ${idx === 1 ? 'md:mt-8' : ''}`}
              >
                <span className="display absolute -top-5 start-6 grid size-11 place-items-center rounded-full bg-ink text-base text-surface">
                  {idx + 1}
                </span>
                <h3 className="text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2.5 text-base leading-relaxed text-ink/70">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
