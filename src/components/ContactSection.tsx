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

  const infoRow = (Icon: typeof Phone, label: string, children: JSX.Element) => (
    <div className="flex items-start gap-4 border-t border-ink/10 py-5">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-butter text-ink">
        <Icon className="size-[18px]" />
      </span>
      <div>
        <p className="text-sm font-bold text-ink">{label}</p>
        <div className="mt-1 space-y-0.5 text-base text-muted">{children}</div>
      </div>
    </div>
  );

  return (
    <section id="contact" className="bg-sand py-20 sm:py-28">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="display mt-4 text-4xl leading-[1.1] sm:text-5xl">{t.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-muted">{t.subtitle}</p>

          <div className="mt-8">
            {phones.length > 0 &&
              infoRow(
                Phone,
                t.phoneLabel,
                <>
                  {phones.map((phone) => (
                    <p key={phone}>
                      <bdi>{phone}</bdi>
                    </p>
                  ))}
                </>,
              )}
            {infoRow(Clock, t.hoursLabel, <p>{hours}</p>)}
            {locations.length > 0 &&
              infoRow(
                MapPin,
                t.locationsLabel,
                <>
                  {locations.map((loc, idx) => (
                    <p key={`${loc.location ?? idx}`}>{loc.location}</p>
                  ))}
                </>,
              )}
          </div>
        </div>

        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="rounded-[2rem] bg-card p-7 shadow-[0_20px_40px_-24px_rgba(30,42,39,0.35)] sm:p-9 lg:col-span-7"
        >
          {sent && (
            <div className="mb-5 flex items-center gap-2 rounded-2xl bg-sage p-4 text-sm font-semibold text-primary-dark">
              <CheckCircle2 className="size-4 shrink-0" />
              <span>{t.form.success}</span>
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-2xl bg-[#F8DDD3] p-4 text-sm font-semibold text-[#8F2E10]">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-ink">{t.form.name} *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.form.namePlaceholder}
                className="field"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-ink">{t.form.email} *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.form.emailPlaceholder}
                className="field"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-ink">{t.form.phone} *</label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="field !w-16 text-center"
                />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder={t.form.phonePlaceholder}
                  className="field flex-1"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink">{t.form.subject}</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={t.form.subjectPlaceholder}
                className="field"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-ink">{t.form.message} *</label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.form.messagePlaceholder}
                className="field resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn mt-8 w-full justify-center bg-accent text-white hover:bg-[#c4552d] disabled:opacity-60 sm:w-auto"
          >
            <Send className="size-4 rtl:-scale-x-100" />
            <span>{submitting ? t.form.sending : t.form.submit}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
