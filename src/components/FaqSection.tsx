import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqDto, Language } from '@/types/landing';
import { pickLocalized } from '@/services/landing-api';
import { translations } from '@/i18n/translations';

export function FaqSection({
  lang,
  faqs,
}: {
  lang: Language;
  faqs: FaqDto[];
}): JSX.Element {
  const t = translations[lang].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items =
    faqs.length > 0
      ? faqs.map((item) => ({
          id: item.id,
          q: pickLocalized(item.question, lang),
          a: pickLocalized(item.answer, lang),
        }))
      : t.fallbackItems.map((item, idx) => ({
          id: `fallback-${idx}`,
          q: item.q,
          a: item.a,
        }));

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold text-primary">
          {t.eyebrow}
        </span>
        <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">{t.title}</h2>
        <p className="mt-3 text-sm text-muted sm:text-base">{t.subtitle}</p>
      </div>

      <div className="mt-10 space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-start font-semibold text-ink transition hover:bg-surface"
              >
                <span className="text-sm sm:text-base">{item.q}</span>
                <ChevronDown
                  className={`size-5 shrink-0 text-primary transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-primary/5 px-6 py-4 text-sm leading-relaxed text-muted">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
