import { Bell, BookOpen, CalendarClock, FileText, PlayCircle, QrCode } from 'lucide-react';
import type { Language } from '@/types/landing';
import { translations } from '@/i18n/translations';

export function PhoneShowcase({ lang }: { lang: Language }): JSX.Element {
  const t = translations[lang].phone;

  return (
    <div className="relative mx-auto w-full max-w-[330px]">
      <div className="absolute -inset-4 -z-10 rounded-[3rem] bg-accent/20 blur-2xl" />
      <div className="rounded-[2.6rem] border-[8px] border-primary-dark bg-surface p-3.5 text-ink shadow-soft">
        <div className="mx-auto mb-3.5 h-5 w-28 rounded-full bg-primary-dark" />

        <div className="space-y-3">
          <div className="rounded-2xl bg-primary p-4 text-white">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] text-sand/85">{t.welcome}</p>
                <p className="mt-0.5 text-sm font-bold">{t.nextClass}</p>
              </div>
              <span className="grid size-9 place-items-center rounded-xl bg-white/15 text-accent">
                <CalendarClock className="size-5" />
              </span>
            </div>
            <div className="mt-3 rounded-xl bg-white/10 px-3 py-2 text-xs">
              <p className="font-semibold text-white">{t.subject}</p>
              <p className="mt-0.5 text-sand/80">{t.time}</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-primary/10 bg-white p-3.5 shadow-sm">
            <div>
              <p className="text-xs font-bold text-primary">{t.qrTitle}</p>
              <p className="mt-0.5 text-[11px] text-muted">{t.qrSubtitle}</p>
            </div>
            <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-sand/70 text-primary">
              <QrCode className="size-7" />
            </div>
          </div>

          <div className="rounded-2xl border border-primary/10 bg-white p-3.5 shadow-sm">
            <div className="mb-2.5 flex items-center gap-2">
              <BookOpen className="size-4 text-primary" />
              <p className="text-xs font-bold text-ink">{t.materialsTitle}</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 rounded-xl bg-surface px-2.5 py-2">
                <FileText className="size-4 shrink-0 text-rose-500" />
                <span className="truncate text-[11px] font-medium">{t.material1}</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-surface px-2.5 py-2">
                <PlayCircle className="size-4 shrink-0 text-primary" />
                <span className="truncate text-[11px] font-medium">{t.material2}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-2xl bg-accent/20 px-3.5 py-2.5 text-primary">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-accent text-primary">
              <Bell className="size-4" />
            </span>
            <p className="truncate text-[11px] font-semibold">{t.notifTitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
