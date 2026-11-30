import { ArrowUpRight, Play } from 'lucide-react';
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
      <section
        id="about"
        className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12"
      >
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {t.about.eyebrow}
          </span>
          <h2 className="text-2xl font-bold leading-snug text-ink sm:text-3xl">{title}</h2>
          <p className="whitespace-pre-line text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
          {about?.externalLinkYoutube && (
            <a
              href={about.externalLinkYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-light"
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
              className="aspect-video w-full rounded-xl border border-border bg-black/90 object-cover"
            />
          ) : about?.image ? (
            <img
              src={about.image}
              alt={title}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl border border-border object-cover"
            />
          ) : (
            <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-border bg-surface p-8 text-center">
              <div className="rounded-xl bg-primary px-4 py-3">
                <img src="/logo-3m2a.svg" alt={title} className="h-14 w-auto object-contain" />
              </div>
              <p className="mt-4 text-xs font-medium text-muted">{t.hero.badge}</p>
            </div>
          )}
        </div>
      </section>

      <section id="team" className="space-y-5">
        <div className="max-w-2xl space-y-2">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {t.team.eyebrow}
          </span>
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">{t.team.title}</h2>
          <p className="text-sm text-muted sm:text-base">{t.team.subtitle}</p>
        </div>

        {team.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => {
              const memberTitle = pickLocalized(member.title, lang);
              const memberRole = pickLocalized(member.careerField, lang);
              const memberDesc = pickLocalized(member.description, lang);
              return (
                <article
                  key={member.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm transition hover:border-primary/40"
                >
                  <div className="aspect-[4/3] bg-surface">
                    <img
                      src={member.image}
                      alt={memberTitle}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-base font-bold text-ink">{memberTitle}</h3>
                    {memberRole && (
                      <p className="mt-0.5 text-xs font-semibold text-primary">{memberRole}</p>
                    )}
                    {memberDesc && (
                      <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-muted">
                        {memberDesc}
                      </p>
                    )}
                    {(member.socialMediaLinks?.length ?? 0) > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-border pt-3">
                        {member.socialMediaLinks!.map((link) => (
                          <a
                            key={`${link.platformName}-${link.url}`}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-primary transition hover:border-primary/40"
                          >
                            <span>{link.platformName}</span>
                            <ArrowUpRight className="size-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.team.fallbackMembers.map((member) => (
              <article
                key={member.name}
                className="rounded-xl border border-border bg-white p-5 transition hover:border-primary/40"
              >
                <div className="grid size-11 place-items-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  {member.initials}
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{member.name}</h3>
                <p className="mt-0.5 text-xs font-semibold text-primary">{member.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{member.desc}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
