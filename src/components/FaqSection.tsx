import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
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
    <section id="faq" className="py-20 sm:py-28">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="display mt-4 text-4xl leading-[1.1] sm:text-5xl">{t.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-muted">{t.subtitle}</p>
        </div>

        <div className="border-b border-ink/10 lg:col-span-8">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.id} className="border-t border-ink/10">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                  className="flex w-full items-center justify-between gap-6 py-6 text-start"
                >
                  <span className="text-lg font-semibold text-ink">{item.q}</span>
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full transition ${
                      isOpen ? 'bg-accent text-white' : 'bg-sand text-ink'
                    }`}
                  >
                    {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="-mt-2 max-w-2xl pb-6 text-base leading-relaxed text-muted">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
