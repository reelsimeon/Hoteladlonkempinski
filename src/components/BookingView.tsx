import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DINING_CATALOG, ROOMS_CATALOG, SPA_TREATMENTS, TRANSLATIONS } from '../data/content';
import { notifyHapticSuccess, sendTelegramPayload, triggerHaptic } from '../lib/telegram';
import type { BookingRecord, Language, RouteId } from '../types';

interface BookingViewProps {
  lang: Language;
  initialService: BookingRecord['service'];
  initialSubject?: string;
  onBookingCreated: (record: BookingRecord) => void;
  onNavigate: (route: RouteId) => void;
}

function formatDateInput(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

export function BookingView({
  lang,
  initialService,
  initialSubject,
  onBookingCreated,
  onNavigate,
}: BookingViewProps) {
  const t = TRANSLATIONS[lang];
  const [service, setService] = useState<BookingRecord['service']>(
    initialService === 'voucher' ? 'stay' : initialService,
  );
  const [checkIn, setCheckIn] = useState(formatDateInput(1));
  const [checkOut, setCheckOut] = useState(formatDateInput(3));
  const [guests, setGuests] = useState(2);
  const [promoCode, setPromoCode] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);
  const [syncedToTelegram, setSyncedToTelegram] = useState(false);

  const options = useMemo(() => {
    if (service === 'stay') {
      return ROOMS_CATALOG.map((r) => ({
        value: r[lang].name,
        rate: r.nightlyRate,
      }));
    }
    if (service === 'dining') {
      return DINING_CATALOG.map((d) => ({ value: d[lang].name, rate: null }));
    }
    if (service === 'spa') {
      return SPA_TREATMENTS[lang].map((s) => ({ value: s.name, rate: null }));
    }
    return [
      { value: lang === 'de' ? 'Adlon Ballsaal (bis 500 Gäste)' : 'Adlon Ballroom (up to 500 guests)', rate: null },
      { value: lang === 'de' ? 'Bel Etage Terrassensalon' : 'Bel Etage Terrace Salon', rate: null },
      { value: lang === 'de' ? 'Hochzeit & Empfang' : 'Wedding & Reception', rate: null },
    ];
  }, [lang, service]);

  const [subject, setSubject] = useState<string>(() => {
    if (initialSubject && options.some((o) => o.value === initialSubject)) return initialSubject;
    return options[0]?.value ?? '';
  });

  const activeSubject = options.some((o) => o.value === subject)
    ? subject
    : options[0]?.value ?? '';

  const nights = useMemo(() => {
    if (service !== 'stay') return 0;
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut, service]);

  const selectedRoomRate = useMemo(() => {
    if (service !== 'stay') return null;
    return options.find((o) => o.value === activeSubject)?.rate ?? null;
  }, [activeSubject, options, service]);

  const estimatedTotal =
    selectedRoomRate !== null ? `€${(selectedRoomRate * nights).toLocaleString(lang === 'de' ? 'de-DE' : 'en-US')}` : undefined;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    triggerHaptic('medium');

    const code = `ADL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: BookingRecord = {
      id: code,
      createdAt: new Date().toISOString(),
      service,
      subject: activeSubject,
      checkIn,
      checkOut: service === 'stay' ? checkOut : undefined,
      guests,
      promoCode: promoCode.trim() || undefined,
      notes: notes.trim() || undefined,
      estimatedTotal,
      status: 'pending',
    };

    const sent = sendTelegramPayload({ type: 'booking_request', lang, ...record });
    setSyncedToTelegram(sent);
    setConfirmed(record);
    onBookingCreated(record);
    notifyHapticSuccess();
  };

  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-12 sm:py-16 adlon-fade-in">
      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7B3E]">
        {t.bookBtn}
      </p>
      <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-normal text-[#1E1B18]">
        {t.bookingTitle}
      </h1>
      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5A5248] max-w-2xl">
        {t.bookingIntro}
      </p>

      {/* Service selector */}
      <div
        role="tablist"
        aria-label="Reservation type"
        className="mt-8 grid grid-cols-4 border border-[#1E1B18]/15 bg-[#EDE7DA]/60 p-1"
      >
        {(
          [
            { id: 'stay', label: t.serviceStay },
            { id: 'dining', label: t.serviceDining },
            { id: 'spa', label: t.serviceSpa },
            { id: 'event', label: t.serviceEvent },
          ] as Array<{ id: BookingRecord['service']; label: string }>
        ).map((tab) => {
          const active = service === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                triggerHaptic('light');
                setService(tab.id);
                setConfirmed(null);
              }}
              className={`min-h-[42px] text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                active
                  ? 'bg-[#FFFFFF] text-[#1E1B18] shadow-xs'
                  : 'text-[#5A5248] hover:text-[#1E1B18]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {confirmed ? (
        <div className="mt-8 bg-[#FFFFFF] border border-[#1E1B18]/12 p-7 sm:p-10 adlon-fade-in">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#9A7B3E] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-3xl text-[#1E1B18]">{t.bookingSuccessTitle}</h2>
              <p className="mt-2 text-sm text-[#5A5248]">
                {lang === 'de'
                  ? `Ihre Referenznummer lautet ${confirmed.id}.`
                  : `Your reference number is ${confirmed.id}.`}
              </p>
            </div>
          </div>

          <dl className="mt-6 border-y border-[#1E1B18]/10 divide-y divide-[#1E1B18]/10 text-sm">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-[#5A5248]">{t.categoryLabel}</dt>
              <dd className="font-medium text-[#1E1B18] text-right">{confirmed.subject}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-[#5A5248]">{t.checkInLabel}</dt>
              <dd className="font-medium text-[#1E1B18] tabular-nums">
                {confirmed.checkIn}
                {confirmed.checkOut ? ` – ${confirmed.checkOut}` : ''}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-[#5A5248]">{t.guestsLabel}</dt>
              <dd className="font-medium text-[#1E1B18] tabular-nums">{confirmed.guests}</dd>
            </div>
            {confirmed.estimatedTotal && (
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#5A5248]">{t.estimateLabel}</dt>
                <dd className="font-serif text-xl text-[#9A7B3E] tabular-nums">
                  {confirmed.estimatedTotal}
                </dd>
              </div>
            )}
          </dl>

          {syncedToTelegram && (
            <p className="mt-4 text-xs text-[#5A5248]">
              {lang === 'de'
                ? 'Direkt an Ihren Telegram-Bot übermittelt.'
                : 'Forwarded directly to your Telegram bot.'}
            </p>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('modify')}
              className="min-h-[44px] px-6 bg-[#1E1B18] hover:bg-[#332E29] text-[#F6F2EA] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
            >
              {t.navModify}
            </button>
            <button
              type="button"
              onClick={() => setConfirmed(null)}
              className="min-h-[44px] px-6 border border-[#1E1B18]/25 hover:border-[#1E1B18] text-[#1E1B18] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
            >
              {lang === 'de' ? 'Weitere Anfrage' : 'New Request'}
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-6 bg-[#FFFFFF] border border-[#1E1B18]/12 p-6 sm:p-8 space-y-5"
        >
          <div className={`grid gap-4 ${service === 'stay' ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
            <label className="block">
              <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
                {t.checkInLabel}
              </span>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                required
                className="w-full min-h-[46px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] tabular-nums focus:outline-none focus:border-[#9A7B3E]"
              />
            </label>

            {service === 'stay' && (
              <label className="block">
                <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
                  {t.checkOutLabel}
                </span>
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                  className="w-full min-h-[46px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] tabular-nums focus:outline-none focus:border-[#9A7B3E]"
                />
              </label>
            )}
          </div>

          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
              {t.categoryLabel}
            </span>
            <select
              value={activeSubject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full min-h-[46px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
            >
              {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.value}
                  {opt.rate ? ` — €${opt.rate} / ${t.perNight}` : ''}
                </option>
              ))}
            </select>
          </label>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
                {t.guestsLabel}
              </span>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full min-h-[46px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] tabular-nums focus:outline-none focus:border-[#9A7B3E]"
              >
                {[1, 2, 3, 4, 6, 8].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
                {t.promoLabel}
              </span>
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder={lang === 'de' ? 'Optional' : 'Optional'}
                className="w-full min-h-[46px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
              />
            </label>
          </div>

          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
              {t.notesLabel}
            </span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                lang === 'de'
                  ? 'Flughafentransfer, Allergien, Zimmerwunsch …'
                  : 'Chauffeur transfer, allergies, preferred floor …'
              }
              className="w-full p-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
            />
          </label>

          {estimatedTotal && (
            <div className="pt-4 border-t border-[#1E1B18]/12 flex items-baseline justify-between gap-4">
              <span className="text-sm text-[#5A5248]">
                {t.estimateLabel} ({nights} {t.nightsLabel})
              </span>
              <span className="font-serif text-3xl text-[#1E1B18] tabular-nums">
                {estimatedTotal}
              </span>
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[50px] bg-[#9A7B3E] hover:bg-[#836731] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
          >
            {t.completeBookingBtn}
          </button>
        </form>
      )}
    </section>
  );
}
