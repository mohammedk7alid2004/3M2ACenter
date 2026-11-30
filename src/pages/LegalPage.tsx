import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import type { Language, LegalContentDto } from '@/types/landing';
import { fetchLegalContent, pickLocalized, type LegalTopic } from '@/services/landing-api';
import { translations } from '@/i18n/translations';

export function LegalPage({
  lang,
  topic,
}: {
  lang: Language;
  topic: LegalTopic;
}): JSX.Element {
  const t = translations[lang].legalPages;
  const pageCopy = t.pages[topic];
  const [content, setContent] = useState<LegalContentDto | null>(null);
  const [loading, setLoading] = useState(topic !== 'account-deletion');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (topic === 'account-deletion') {
      setLoading(false);
      setContent(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    fetchLegalContent(topic, controller.signal)
      .then((res) => setContent(res))
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [topic]);

  const remoteDescription = pickLocalized(content?.description, lang);

  return (
    <main className="wrap max-w-3xl py-12 sm:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4"
      >
        <ArrowLeft className="size-4 rtl:rotate-180" />
        <span>{t.backHome}</span>
      </Link>

      <article className="mt-8">
        <div className="border-b border-ink/10 pb-8">
          <span className="mb-5 grid size-12 shrink-0 place-items-center rounded-full bg-butter text-ink">
            <ShieldCheck className="size-5" />
          </span>
          <div>
            <h1 className="display text-4xl sm:text-5xl">{pageCopy.title}</h1>
            <p className="mt-3 text-base text-muted">{pageCopy.subtitle}</p>
            {content?.updatedAt && (
              <p className="mt-3 text-xs font-semibold text-accent">
                {t.lastUpdated}: {new Date(content.updatedAt).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>

        {loading ? (
          <p className="py-8 text-sm text-muted">{t.loading}</p>
        ) : remoteDescription ? (
          <div className="prose prose-sm mt-6 max-w-none whitespace-pre-line text-sm leading-relaxed text-ink">
            {remoteDescription}
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            <p className="rounded-2xl bg-sand px-4 py-3 text-sm font-medium text-muted">
              {t.fallbackNotice}
            </p>
            {pageCopy.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold text-ink">{section.heading}</h2>
                <p className="mt-2 text-base leading-relaxed text-muted">{section.body}</p>
              </section>
            ))}
          </div>
        )}
      </article>
    </main>
  );
}
