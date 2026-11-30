import { Bell, BookOpen, CalendarClock, FileText, PlayCircle, QrCode } from 'lucide-react';
import type { Language } from '@/types/landing';
import { translations } from '@/i18n/translations';

export function PhoneShowcase({ lang }: { lang: Language }): JSX.Element {
  const t = translations[lang].phone;

  return (
    <div className="relative mx-auto w-full max-w-[310px]">
      <div className="absolute -inset-3 -z-10 rounded-[2.6rem] bg-primary/10 blur-xl" />
      <div className="rounded-[2.2rem] border-[6px] border-primary-dark bg-surface p-3 shadow-soft">
        <div className="mx-auto mb-3 h-4 w-24 rounded-full bg-primary-dark" />

        <div className="space-y-2.5">
          <div className="rounded-xl bg-primary p-3.5 text-white">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] text-white/75">{t.welcome}</p>
                <p className="mt-0.5 text-sm font-bold">{t.nextClass}</p>
              </div>
              <span className="grid size-8 place-items-center rounded-lg bg-white/15 text-accent">
                <CalendarClock className="size-4" />
              </span>
            </div>
            <div className="mt-2.5 rounded-lg bg-white/10 px-3 py-2 text-xs">
              <p className="font-semibold text-white">{t.subject}</p>
              <p className="mt-0.5 text-[11px] text-white/80">{t.time}</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-white p-3">
            <div>
              <p className="text-xs font-bold text-primary">{t.qrTitle}</p>
              <p className="mt-0.5 text-[11px] text-muted">{t.qrSubtitle}</p>
            </div>
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <QrCode className="size-5" />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-white p-3">
            <div className="mb-2 flex items-center gap-2">
              <BookOpen className="size-4 text-primary" />
              <p className="text-xs font-bold text-ink">{t.materialsTitle}</p>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 rounded-lg bg-surface px-2.5 py-1.5">
                <FileText className="size-3.5 shrink-0 text-rose-500" />
                <span className="truncate text-[11px] font-medium text-ink">{t.material1}</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-surface px-2.5 py-1.5">
                <PlayCircle className="size-3.5 shrink-0 text-primary" />
                <span className="truncate text-[11px] font-medium text-ink">{t.material2}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-accent/30 bg-accent/15 px-3 py-2 text-primary">
            <span className="grid size-6 shrink-0 place-items-center rounded-md bg-accent text-primary">
              <Bell className="size-3.5" />
            </span>
            <p className="truncate text-[11px] font-semibold">{t.notifTitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
