import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, MapPin, Phone, Send } from 'lucide-react';
import type { CenterSettingsDto, Language, SocialSettingsDto } from '@/types/landing';
import { submitContactUs } from '@/services/landing-api';
import { translations } from '@/i18n/translations';

export function ContactSection({
  lang,
  settings,
  social,
}: {
  lang: Language;
  settings: CenterSettingsDto | null;
  social: SocialSettingsDto | null;
}): JSX.Element {
  const t = translations[lang].contact;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+20');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const phones = [
    settings?.mainPhoneNumber || social?.mainPhoneNumber,
    ...(settings?.othersPhoneNumbers ?? social?.othersPhoneNumbers ?? []),
  ].filter((v): v is string => Boolean(v && v.trim()));

  const locations = (settings?.locations?.length ? settings.locations : social?.locations) ?? [];
  const hours =
    lang === 'ar'
      ? settings?.workingHoursAr || settings?.workingHoursEn || t.fallbackHours
      : settings?.workingHoursEn || settings?.workingHoursAr || t.fallbackHours;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSent(false);

    if (!name.trim() || !email.trim() || !phoneNumber.trim() || !message.trim()) {
      setError(t.form.validationRequired);
      return;
    }

    setSubmitting(true);
    try {
      await submitContactUs({
        name: name.trim(),
        email: email.trim(),
        phoneCountryCode: countryCode.trim() || '+20',
        phoneNumber: phoneNumber.trim(),
        subject: subject.trim() || undefined,
        message: message.trim(),
      });
      setSent(true);
      setName('');
      setEmail('');
      setPhoneNumber('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : t.form.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold text-primary">
            {t.eyebrow}
          </span>
          <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">{t.title}</h2>
          <p className="text-sm leading-relaxed text-muted sm:text-base">{t.subtitle}</p>

          <div className="space-y-4 pt-2">
            {phones.length > 0 && (
              <div className="flex items-start gap-3.5 rounded-2xl border border-primary/10 bg-white p-4 shadow-sm">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Phone className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-ink">{t.phoneLabel}</p>
                  <div className="mt-1 space-y-0.5 text-sm text-muted">
                    {phones.map((phone) => (
                      <p key={phone}>
                        <bdi>{phone}</bdi>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3.5 rounded-2xl border border-primary/10 bg-white p-4 shadow-sm">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Clock className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-ink">{t.hoursLabel}</p>
                <p className="mt-1 text-sm text-muted">{hours}</p>
              </div>
            </div>

            {locations.length > 0 && (
              <div className="flex items-start gap-3.5 rounded-2xl border border-primary/10 bg-white p-4 shadow-sm">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-ink">{t.locationsLabel}</p>
                  <div className="mt-1 space-y-1 text-sm text-muted">
                    {locations.map((loc, idx) => (
                      <p key={`${loc.location ?? idx}`}>{loc.location}</p>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="rounded-3xl border border-primary/10 bg-white p-6 shadow-soft sm:p-8 lg:col-span-7"
        >
          {sent && (
            <div className="mb-5 flex items-center gap-2.5 rounded-2xl bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
              <CheckCircle2 className="size-5 shrink-0 text-emerald-600" />
              <span>{t.form.success}</span>
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-2xl bg-rose-50 p-4 text-sm font-medium text-rose-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink">{t.form.name} *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.form.namePlaceholder}
                className="h-11 w-full rounded-xl border border-primary/15 bg-surface px-4 text-sm outline-none transition focus:border-primary focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink">
                {t.form.email} *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.form.emailPlaceholder}
                className="h-11 w-full rounded-xl border border-primary/15 bg-surface px-4 text-sm outline-none transition focus:border-primary focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink">
                {t.form.phone} *
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="h-11 w-20 rounded-xl border border-primary/15 bg-surface px-3 text-center text-sm outline-none focus:border-primary focus:bg-white"
                />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder={t.form.phonePlaceholder}
                  className="h-11 flex-1 rounded-xl border border-primary/15 bg-surface px-4 text-sm outline-none transition focus:border-primary focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink">
                {t.form.subject}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={t.form.subjectPlaceholder}
                className="h-11 w-full rounded-xl border border-primary/15 bg-surface px-4 text-sm outline-none transition focus:border-primary focus:bg-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-ink">
                {t.form.message} *
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.form.messagePlaceholder}
                className="w-full rounded-xl border border-primary/15 bg-surface p-4 text-sm outline-none transition focus:border-primary focus:bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white transition hover:bg-primary-light disabled:opacity-60 sm:w-auto"
          >
            <Send className="size-4" />
            <span>{submitting ? t.form.sending : t.form.submit}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
