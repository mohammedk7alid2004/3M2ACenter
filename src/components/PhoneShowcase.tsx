import { Bell, CalendarClock, FileText, PlayCircle, QrCode } from 'lucide-react';
import type { Language } from '@/types/landing';
import { translations } from '@/i18n/translations';

export function PhoneShowcase({ lang }: { lang: Language }): JSX.Element {
  const t = translations[lang].phone;

  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      {/* flat colour block behind the phone */}
      <div className="absolute -bottom-6 -start-8 -z-10 h-[88%] w-[88%] rounded-[2.5rem] bg-butter" />
      <div className="absolute -end-6 -top-6 -z-10 size-28 rounded-full bg-sage" />

      <div className="rotate-[2deg] rounded-[2.4rem] bg-ink p-2.5 shadow-[0_24px_40px_-18px_rgba(30,42,39,0.45)] rtl:-rotate-[2deg]">
        <div className="rounded-[1.9rem] bg-surface p-3.5">
          <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-ink/15" />

          <p className="text-[11px] font-medium text-muted">{t.welcome}</p>
          <p className="display mt-0.5 text-xl leading-tight">{t.nextClass}</p>

          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-primary p-3.5 text-white">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15">
              <CalendarClock className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{t.subject}</p>
              <p className="text-[11px] text-white/75">{t.time}</p>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-3 rounded-2xl bg-butter/70 p-3.5">
            <div>
              <p className="text-xs font-bold text-ink">{t.qrTitle}</p>
              <p className="mt-0.5 text-[11px] text-ink/65">{t.qrSubtitle}</p>
            </div>
            <QrCode className="size-9 shrink-0 text-ink" strokeWidth={1.6} />
          </div>

          <div className="mt-2.5 rounded-2xl border border-border bg-card p-3.5">
            <p className="mb-2 text-xs font-bold text-ink">{t.materialsTitle}</p>
            <div className="space-y-2 text-[11px] font-medium text-ink">
              <div className="flex items-center gap-2">
                <FileText className="size-4 shrink-0 text-accent" />
                <span className="truncate">{t.material1}</span>
              </div>
              <div className="flex items-center gap-2">
                <PlayCircle className="size-4 shrink-0 text-primary" />
                <span className="truncate">{t.material2}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -end-4 flex max-w-[230px] -rotate-[3deg] items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_10px_24px_-10px_rgba(30,42,39,0.35)] rtl:rotate-[3deg]">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-white">
          <Bell className="size-3.5" />
        </span>
        <p className="text-[11px] font-semibold leading-snug text-ink">{t.notifTitle}</p>
      </div>
    </div>
  );
}
