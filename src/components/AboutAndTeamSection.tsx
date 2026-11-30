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

const TINTS = ['bg-butter', 'bg-sage', 'bg-sand', 'bg-[#F2D5C6]'] as const;

function TeamMemberCard({
  member,
  lang,
  index,
}: {
  member: TeamMemberDto;
  lang: Language;
  index: number;
}): JSX.Element {
  const [imgFailed, setImgFailed] = useState(false);
  const memberTitle = pickLocalized(member.title, lang);
  const memberRole = pickLocalized(member.careerField, lang);
  const memberDesc = pickLocalized(member.description, lang);
  const hasImage = Boolean(member.image) && !imgFailed;

  return (
    <article className="flex flex-col">
      <div className={`aspect-[4/5] overflow-hidden rounded-[1.75rem] ${TINTS[index % 4]}`}>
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
            <span className="display text-6xl text-ink/70">{getInitials(memberTitle)}</span>
          </div>
        )}
      </div>

      <h3 className="mt-4 text-lg font-bold text-ink">{memberTitle}</h3>
      {memberRole && <p className="text-sm font-semibold text-accent">{memberRole}</p>}
      {memberDesc && (
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{memberDesc}</p>
      )}
      {(member.socialMediaLinks?.length ?? 0) > 0 && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
          {member.socialMediaLinks!.map((link) => (
            <a
              key={`${link.platformName}-${link.url}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            >
              <span>{link.platformName}</span>
              <ArrowUpRight className="size-3 rtl:-scale-x-100" />
            </a>
          ))}
        </div>
      )}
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
      <section id="about" className="bg-primary py-20 text-white sm:py-28">
        <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow !text-butter">{t.about.eyebrow}</p>
            <h2 className="display mt-4 text-4xl leading-[1.1] !text-white sm:text-5xl">{title}</h2>
            <p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-white/80">
              {description}
            </p>
            {about?.externalLinkYoutube && (
              <a
                href={about.externalLinkYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-8 bg-butter text-ink hover:bg-white"
              >
                <Play className="size-4 fill-current" />
                <span>{t.about.watchVideo}</span>
              </a>
            )}
          </div>

          <div className="lg:col-span-6">
            {about?.video ? (
              <video
                src={about.video}
                controls
                playsInline
                className="aspect-video w-full rounded-[2rem] bg-black/90 object-cover"
              />
            ) : about?.image ? (
              <img
                src={about.image}
                alt={title}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[2rem] object-cover"
              />
            ) : (
              <div className="relative flex aspect-[4/3] -rotate-[1.5deg] flex-col items-center justify-center rounded-[2rem] bg-primary-dark p-8 text-center ring-1 ring-white/10 rtl:rotate-[1.5deg]">
                <span className="absolute -end-3 -top-3 size-16 rounded-full bg-accent" />
                <img src="/logo-3m2a.svg" alt={title} className="h-16 w-auto object-contain" />
                <p className="mt-4 text-sm font-medium text-white/70">{t.hero.badge}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="team" className="py-20 sm:py-28">
        <div className="wrap">
          <p className="eyebrow">{t.team.eyebrow}</p>
          <h2 className="display mt-4 max-w-2xl text-4xl leading-[1.1] sm:text-5xl">
            {t.team.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">{t.team.subtitle}</p>

          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {loading && team.length === 0
              ? Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx}>
                    <div className="aspect-[4/5] animate-pulse rounded-[1.75rem] bg-sand" />
                    <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-sand" />
                    <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-sand" />
                  </div>
                ))
              : team.length > 0
                ? team.map((member, idx) => (
                    <TeamMemberCard key={member.id} member={member} lang={lang} index={idx} />
                  ))
                : t.team.fallbackMembers.map((member, idx) => (
                    <article key={member.name}>
                      <div
                        className={`flex aspect-[4/5] items-center justify-center rounded-[1.75rem] ${TINTS[idx % 4]}`}
                      >
                        <span className="display text-6xl text-ink/70">{member.initials}</span>
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-ink">{member.name}</h3>
                      <p className="text-sm font-semibold text-accent">{member.role}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{member.desc}</p>
                    </article>
                  ))}
          </div>
        </div>
      </section>
    </>
  );
}
