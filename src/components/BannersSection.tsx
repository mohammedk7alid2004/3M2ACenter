import { ArrowUpRight } from 'lucide-react';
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
    <section className="pb-20 sm:pb-24">
      <div className="wrap">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className="display mt-3 text-3xl sm:text-4xl">{t.title}</h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {banners.map((banner) => (
            <div key={banner.id}>
              <div className="aspect-[16/9] overflow-hidden rounded-3xl bg-sand">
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
                <a
                  href={banner.redirectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4"
                >
                  <span>{t.visitLink}</span>
                  <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
