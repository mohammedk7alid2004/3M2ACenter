import { Play } from 'lucide-react';
import type { AboutUsDto, Language, TeamMemberDto } from '@/types/landing';
import { pickLocalized } from '@/services/landing-api';
import { translations } from '@/i18n/translations';

export function AboutAndTeamSection({
  lang,
  about,
  team,
}: {
  lang: Language;
  about: AboutUsDto | null;
  team: TeamMemberDto[];
}): JSX.Element {
  const t = translations[lang];
  const title = pickLocalized(about?.title, lang) || t.about.fallbackTitle;
  const description = pickLocalized(about?.description, lang) || t.about.fallbackDescription;

  return (
    <>
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 rounded-[2rem] bg-primary p-8 text-white shadow-soft sm:p-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-accent">
              {t.about.eyebrow}
            </span>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-sand/90 sm:text-base">
              {description}
            </p>
            {about?.externalLinkYoutube && (
              <a
                href={about.externalLinkYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-primary transition hover:brightness-105"
              >
                <Play className="size-4 fill-current" />
                <span>{t.about.watchVideo}</span>
              </a>
            )}
          </div>

          <div className="lg:col-span-5">
            {about?.video ? (
              <video
                src={about.video}
                controls
                playsInline
                className="aspect-video w-full rounded-2xl border border-white/15 bg-black/40 object-cover"
              />
            ) : about?.image ? (
              <img
                src={about.image}
                alt={title}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl border border-white/15 object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-white/15 bg-primary-dark/60 p-8 text-center">
                <img src="/logo-3m2a.svg" alt={title} className="h-24 w-auto object-contain" />
                <p className="mt-4 text-xs font-medium text-sand/80">
                  {t.hero.badge}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {team.length > 0 && (
        <section id="team" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold text-primary">
              {t.team.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-ink">{t.team.title}</h2>
            <p className="mt-2.5 text-sm text-muted sm:text-base">{t.team.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => {
              const memberTitle = pickLocalized(member.title, lang);
              const memberRole = pickLocalized(member.careerField, lang);
              const memberDesc = pickLocalized(member.description, lang);
              return (
                <article
                  key={member.id}
                  className="overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
                >
                  <div className="aspect-[4/3] bg-primary/5">
                    <img
                      src={member.image}
                      alt={memberTitle}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-ink">{memberTitle}</h3>
                    {memberRole && (
                      <p className="mt-1 text-xs font-semibold text-primary">{memberRole}</p>
                    )}
                    {memberDesc && (
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">
                        {memberDesc}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}
