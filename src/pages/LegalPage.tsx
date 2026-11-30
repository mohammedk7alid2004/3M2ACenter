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
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light"
      >
        <ArrowLeft className="size-4 rtl:rotate-180" />
        <span>{t.backHome}</span>
      </Link>

      <article className="mt-6 rounded-3xl border border-primary/10 bg-white p-7 shadow-soft sm:p-10">
        <div className="flex items-start gap-4 border-b border-primary/10 pb-6">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
            <ShieldCheck className="size-6" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">{pageCopy.title}</h1>
            <p className="mt-1.5 text-sm text-muted">{pageCopy.subtitle}</p>
            {content?.updatedAt && (
              <p className="mt-2 text-xs font-medium text-primary/80">
                {t.lastUpdated}: {new Date(content.updatedAt).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>

        {loading ? (
          <p className="py-10 text-sm text-muted">{t.loading}</p>
        ) : remoteDescription ? (
          <div className="prose prose-sm mt-7 max-w-none whitespace-pre-line text-sm leading-relaxed text-ink">
            {remoteDescription}
          </div>
        ) : (
          <div className="mt-7 space-y-6">
            <p className="rounded-xl bg-surface px-4 py-3 text-xs font-medium text-muted">
              {t.fallbackNotice}
            </p>
            {pageCopy.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-base font-bold text-primary">{section.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{section.body}</p>
              </section>
            ))}
          </div>
        )}
      </article>
    </main>
  );
}
