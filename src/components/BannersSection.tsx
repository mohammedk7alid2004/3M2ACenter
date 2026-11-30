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
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5 text-accent" />
            {t.eyebrow}
          </span>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">{t.title}</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="group overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-primary/5">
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
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              )}
            </div>
            {banner.redirectLink && (
              <div className="flex items-center justify-end px-4 py-3">
                <a
                  href={banner.redirectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-light"
                >
                  <span>{t.visitLink}</span>
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
