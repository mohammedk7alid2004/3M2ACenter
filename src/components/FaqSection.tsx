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
    <section id="faq" className="space-y-5">
      <div className="max-w-2xl space-y-2">
        <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {t.eyebrow}
        </span>
        <h2 className="text-2xl font-bold text-ink sm:text-3xl">{t.title}</h2>
        <p className="text-sm text-muted sm:text-base">{t.subtitle}</p>
      </div>

      <div className="space-y-2.5">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl border border-border bg-white transition hover:border-primary/40"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-semibold text-ink transition hover:bg-surface"
              >
                <span className="text-sm sm:text-base">{item.q}</span>
                <ChevronDown
                  className={`size-4 shrink-0 text-primary transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted">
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
