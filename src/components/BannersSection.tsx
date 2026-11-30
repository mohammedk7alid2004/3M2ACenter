import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { ActiveBannerDto, Language } from '@/types/landing';
import { translations } from '@/i18n/translations';

export function BannersSection({
  lang,
  banners,
}: {
  lang: Language;
  banners: ActiveBannerDto[];
}): JSX.Element | null {
  if (banners.length === 0) return null;
  const t = translations[lang].banners;

  const isVideo = (banner: ActiveBannerDto) =>
    banner.fileType === 2 ||
    banner.fileType === 'Video' ||
    banner.contentType?.toLowerCase().startsWith('video/');

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5 text-accent" />
            {t.eyebrow}
          </span>
          <h2 className="mt-2 text-2xl font-bold text-ink">{t.title}</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="group overflow-hidden rounded-xl border border-border bg-white shadow-sm transition hover:border-primary/40"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-surface">
              {isVideo(banner) ? (
                <video
                  src={banner.fileUrl}
                  controls
                  playsInline
                  muted
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={banner.fileUrl}
                  alt={banner.fileName}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            {banner.redirectLink && (
              <div className="flex items-center justify-end border-t border-border px-4 py-2.5">
                <a
                  href={banner.redirectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-light"
                >
                  <span>{t.visitLink}</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
