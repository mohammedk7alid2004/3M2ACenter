import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import type { AboutUsDto, Language, TeamMemberDto } from '@/types/landing';
import { pickLocalized } from '@/services/landing-api';
import { translations } from '@/i18n/translations';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '3M';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function TeamMemberCard({
  member,
  lang,
}: {
  member: TeamMemberDto;
  lang: Language;
}): JSX.Element {
  const [imgFailed, setImgFailed] = useState(false);
  const memberTitle = pickLocalized(member.title, lang);
  const memberRole = pickLocalized(member.careerField, lang);
  const memberDesc = pickLocalized(member.description, lang);
  const hasImage = Boolean(member.image) && !imgFailed;

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-soft sm:w-[calc(50%-0.625rem)] lg:w-[268px]">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/10 via-surface to-sand/30">
        {hasImage ? (
          <img
            src={member.image}
            alt={memberTitle}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="grid size-16 place-items-center rounded-2xl bg-primary text-lg font-extrabold text-accent shadow-sm">
              {getInitials(memberTitle)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold text-ink">{memberTitle}</h3>
        {memberRole && (
          <div className="mt-1.5">
            <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              {memberRole}
            </span>
          </div>
        )}
        {memberDesc && (
          <p className="mt-2.5 line-clamp-3 flex-1 text-xs leading-relaxed text-muted">
            {memberDesc}
          </p>
        )}
        {(member.socialMediaLinks?.length ?? 0) > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-border pt-3">
            {member.socialMediaLinks!.map((link) => (
              <a
                key={`${link.platformName}-${link.url}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-primary transition hover:border-primary/40 hover:bg-primary/5"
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
}

export function AboutAndTeamSection({
  lang,
  about,
  team,
  loading = false,
}: {
  lang: Language;
  about: AboutUsDto | null;
  team: TeamMemberDto[];
  loading?: boolean;
}): JSX.Element {
  const t = translations[lang];
  const title = pickLocalized(about?.title, lang) || t.about.fallbackTitle;
  const description = pickLocalized(about?.description, lang) || t.about.fallbackDescription;

  return (
    <>
      <section
        id="about"
        className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8 lg:grid-cols-12"
      >
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold text-primary">
            {t.about.eyebrow}
          </span>
          <h2 className="text-2xl font-extrabold leading-snug text-ink sm:text-3xl">{title}</h2>
          <p className="whitespace-pre-line border-s-4 border-accent ps-4 text-sm leading-relaxed text-muted sm:text-base">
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
              className="aspect-video w-full rounded-2xl border border-border bg-black/90 object-cover"
            />
          ) : about?.image ? (
            <img
              src={about.image}
              alt={title}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl border border-border object-cover"
            />
          ) : (
            <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-primary/15 bg-gradient-to-br from-primary to-primary-dark p-8 text-center text-white">
              <img src="/logo-3m2a.svg" alt={title} className="h-16 w-auto object-contain" />
              <p className="mt-4 text-xs font-medium text-sand/85">{t.hero.badge}</p>
            </div>
          )}
        </div>
      </section>

      <section id="team" className="space-y-6">
        <div className="mx-auto max-w-2xl space-y-2 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold text-primary">
            {t.team.eyebrow}
          </span>
          <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">{t.team.title}</h2>
          <p className="text-sm text-muted sm:text-base">{t.team.subtitle}</p>
        </div>

        {loading && team.length === 0 ? (
          <div className="flex flex-wrap justify-center gap-5">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="w-full overflow-hidden rounded-2xl border border-border bg-white p-4 shadow-sm sm:w-[calc(50%-0.625rem)] lg:w-[268px]"
              >
                <div className="aspect-[4/3] animate-pulse rounded-xl bg-surface" />
                <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-surface" />
                <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-surface" />
                <div className="mt-3 h-10 w-full animate-pulse rounded bg-surface" />
              </div>
            ))}
          </div>
        ) : team.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-5">
            {team.map((member) => (
              <TeamMemberCard key={member.id} member={member} lang={lang} />
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-5">
            {t.team.fallbackMembers.map((member) => (
              <article
                key={member.name}
                className="w-full rounded-2xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-soft sm:w-[calc(50%-0.625rem)] lg:w-[268px]"
              >
                <div className="grid size-12 place-items-center rounded-xl bg-primary text-sm font-extrabold text-accent">
                  {member.initials}
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{member.name}</h3>
                <div className="mt-1">
                  <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {member.role}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">{member.desc}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
