import { useState, type FormEvent } from 'react';
import { CheckCircle2, Star, X } from 'lucide-react';
import {
  CAREERS_LIST,
  DINING_CATALOG,
  EVENT_SPACES,
  GALLERY_PLATES,
  HOTEL_IMAGES,
  LOYALTY_TIERS,
  PRESS_ITEMS,
  ROOMS_CATALOG,
  SPA_TREATMENTS,
  TRANSLATIONS,
  VOUCHERS_CATALOG,
} from '../data/content';
import { notifyHapticSuccess, sendTelegramPayload, triggerHaptic } from '../lib/telegram';
import type { BookingRecord, GuestReview, Language, RouteId } from '../types';
import { LuxuryImage } from './LuxuryImage';

interface CommonProps {
  lang: Language;
  onStartBooking: (service: BookingRecord['service'], subject?: string) => void;
  onNavigate?: (route: RouteId) => void;
}

function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-3xl mb-10 sm:mb-12">
      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7B3E]">
        {eyebrow}
      </p>
      <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#1E1B18]">
        {title}
      </h1>
      {intro && (
        <p className="mt-4 text-[15px] leading-[1.75] text-[#5A5248]">{intro}</p>
      )}
    </div>
  );
}

/* ---------------- Rooms & Suites ---------------- */
export function RoomsView({ lang, onStartBooking }: CommonProps) {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<'all' | 'room' | 'suite'>('all');
  const visible = ROOMS_CATALOG.filter((r) => filter === 'all' || r.category === filter);

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 adlon-fade-in">
      <PageHeader eyebrow={t.navRooms} title={t.roomsTitle} intro={t.roomsIntro} />

      <div className="mb-8 inline-flex border border-[#1E1B18]/15 bg-[#EDE7DA]/60 p-1">
        {(
          [
            { id: 'all', label: t.filterAll },
            { id: 'room', label: t.filterRooms },
            { id: 'suite', label: t.filterSuites },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              triggerHaptic('light');
              setFilter(item.id);
            }}
            className={`min-h-[38px] px-5 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
              filter === item.id
                ? 'bg-[#FFFFFF] text-[#1E1B18]'
                : 'text-[#5A5248] hover:text-[#1E1B18]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {visible.map((room) => {
          const copy = room[lang];
          return (
            <article
              key={room.id}
              className="bg-[#FFFFFF] border border-[#1E1B18]/10 flex flex-col"
            >
              <LuxuryImage src={room.image} alt={copy.name} className="aspect-[16/10] w-full" />
              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#9A7B3E]">
                  {copy.meta}
                </p>
                <h2 className="mt-2 font-serif text-3xl text-[#1E1B18]">{copy.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5A5248] flex-1">
                  {copy.description}
                </p>
                <p className="mt-4 text-xs text-[#5A5248]">
                  {copy.highlights.join(' · ')}
                </p>
                <div className="mt-6 pt-5 border-t border-[#1E1B18]/10 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-serif text-2xl text-[#1E1B18] tabular-nums">
                      {room.nightlyRate ? `€${room.nightlyRate}` : t.uponRequest}
                    </p>
                    {room.nightlyRate && (
                      <p className="text-[11px] text-[#5A5248]">{t.perNight}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartBooking('stay', copy.name)}
                    className="min-h-[44px] px-6 bg-[#9A7B3E] hover:bg-[#836731] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                  >
                    {t.reserveBtn}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Restaurants & Bars ---------------- */
export function DiningView({ lang, onStartBooking }: CommonProps) {
  const t = TRANSLATIONS[lang];
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 adlon-fade-in">
      <PageHeader eyebrow={t.navDining} title={t.diningTitle} intro={t.diningIntro} />

      <div className="space-y-8">
        {DINING_CATALOG.map((venue, idx) => {
          const copy = venue[lang];
          const isGate = venue.id === 'brasserie-quarre';
          return (
            <article
              key={venue.id}
              className="grid lg:grid-cols-2 items-stretch bg-[#FFFFFF] border border-[#1E1B18]/10"
            >
              <LuxuryImage
                src={venue.image}
                alt={copy.name}
                className={`aspect-[16/10] lg:aspect-auto lg:min-h-[340px] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
                imgClassName={
                  isGate
                    ? 'object-cover object-[22%_60%] scale-[1.58] origin-[0%_48%]'
                    : 'object-cover object-center'
                }
              />
              <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9A7B3E]">
                  {copy.meta}
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1E1B18]">
                  {copy.name}
                </h2>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5A5248] max-w-lg">
                  {copy.description}
                </p>
                <p className="mt-4 text-xs font-medium text-[#1E1B18] tabular-nums">
                  {copy.hours}
                </p>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onStartBooking('dining', copy.name)}
                    className="min-h-[44px] px-6 bg-[#1E1B18] hover:bg-[#332E29] text-[#F6F2EA] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                  >
                    {t.reserveTableBtn}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Luxury Spa ---------------- */
export function SpaView({ lang, onStartBooking }: CommonProps) {
  const t = TRANSLATIONS[lang];
  const treatments = SPA_TREATMENTS[lang];

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 adlon-fade-in">
      <PageHeader eyebrow={t.navSpa} title={t.spaTitle} intro={t.spaIntro} />

      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7">
          <LuxuryImage
            src={HOTEL_IMAGES.spaPool}
            alt="Hotel Adlon neoclassical indoor swimming pool"
            className="aspect-[16/10] lg:h-full w-full"
          />
        </div>
        <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#1E1B18]/10 p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9A7B3E]">
              {t.spaHoursLabel}
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#1E1B18]">
              {t.spaTreatmentsTitle}
            </h2>
            <div className="mt-6 divide-y divide-[#1E1B18]/10 border-y border-[#1E1B18]/10">
              {treatments.map((tr) => (
                <div key={tr.name} className="py-4 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#1E1B18]">{tr.name}</p>
                    <p className="text-xs text-[#5A5248] mt-0.5 tabular-nums">{tr.duration}</p>
                  </div>
                  <p className="text-sm font-medium text-[#9A7B3E] tabular-nums shrink-0">
                    {tr.price}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStartBooking('spa', treatments[0].name)}
            className="mt-7 w-full min-h-[48px] bg-[#9A7B3E] hover:bg-[#836731] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
          >
            {t.requestAppointmentBtn}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Meetings & Events ---------------- */
export function MeetingsView({ lang, onStartBooking }: CommonProps) {
  const t = TRANSLATIONS[lang];
  const spaces = EVENT_SPACES[lang];

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 adlon-fade-in">
      <PageHeader eyebrow={t.navMeetings} title={t.meetingsTitle} intro={t.meetingsIntro} />

      <div className="bg-[#FFFFFF] border border-[#1E1B18]/10 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[560px]">
          <thead>
            <tr className="border-b border-[#1E1B18]/15 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5A5248]">
              <th className="px-6 py-4">{lang === 'de' ? 'Raum' : 'Salon'}</th>
              <th className="px-6 py-4">{t.meetingsTableArea}</th>
              <th className="px-6 py-4">{t.meetingsTableCapacity}</th>
              <th className="px-6 py-4">{t.meetingsTableSetting}</th>
              <th className="px-6 py-4 text-right" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E1B18]/10 text-sm">
            {spaces.map((space) => (
              <tr key={space.name} className="hover:bg-[#F6F2EA]/70 transition-colors">
                <td className="px-6 py-5 font-serif text-xl text-[#1E1B18]">{space.name}</td>
                <td className="px-6 py-5 text-[#5A5248] tabular-nums">{space.area}</td>
                <td className="px-6 py-5 text-[#5A5248] tabular-nums">{space.capacity}</td>
                <td className="px-6 py-5 text-[#5A5248]">{space.setting}</td>
                <td className="px-6 py-5 text-right">
                  <button
                    type="button"
                    onClick={() => onStartBooking('event', space.name)}
                    className="text-xs font-semibold tracking-[0.1em] uppercase text-[#9A7B3E] hover:text-[#1E1B18] whitespace-nowrap"
                  >
                    {t.sendInquiryBtn}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ---------------- Weddings ---------------- */
export function WeddingsView({ lang, onStartBooking }: CommonProps) {
  const t = TRANSLATIONS[lang];
  const pillars =
    lang === 'de'
      ? [
          {
            title: 'Persönliche Hochzeitsplanung',
            text: 'Von der ersten Besichtigung bis zum letzten Walzer begleitet Sie ein eigenes Team.',
          },
          {
            title: 'Champagnerempfang am Tor',
            text: 'Stilvolle Aperitifs auf der Bel Etage mit direktem Blick auf den Pariser Platz.',
          },
          {
            title: 'Kulinarische Maßanfertigung',
            text: 'Individuelle Hochzeitsmenüs, Sommelier-Begleitung und Patisserie aus dem eigenen Haus.',
          },
        ]
      : [
          {
            title: 'Dedicated Wedding Specialists',
            text: 'From your first private walk-through to the final toast, every detail is quietly orchestrated.',
          },
          {
            title: 'Champagne Reception at the Gate',
            text: 'Bel Etage aperitifs overlooking Pariser Platz and the illuminated Brandenburg Gate.',
          },
          {
            title: 'Bespoke Culinary Menus',
            text: 'Tailored multi-course wedding banquets, rare vintages, and artisanal patisserie cakes.',
          },
        ];

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 adlon-fade-in">
      <PageHeader eyebrow={t.navWeddings} title={t.weddingsTitle} intro={t.weddingsIntro} />

      <div className="grid lg:grid-cols-2 items-stretch bg-[#FFFFFF] border border-[#1E1B18]/10 mb-10">
        <LuxuryImage
          src={HOTEL_IMAGES.grandStaircase}
          alt="Hotel Adlon wedding grand staircase"
          className="aspect-[16/10] lg:aspect-auto lg:min-h-[380px]"
        />
        <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="space-y-6 divide-y divide-[#1E1B18]/10">
            {pillars.map((p) => (
              <div key={p.title} className="pt-5 first:pt-0">
                <h2 className="font-serif text-2xl text-[#1E1B18]">{p.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A5248]">{p.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <button
              type="button"
              onClick={() =>
                onStartBooking(
                  'event',
                  lang === 'de' ? 'Hochzeit & Empfang' : 'Wedding & Reception',
                )
              }
              className="min-h-[46px] px-7 bg-[#9A7B3E] hover:bg-[#836731] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
            >
              {t.sendInquiryBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Gallery with Lightbox ---------------- */
export function GalleryView({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];
  const [activeId, setActiveId] = useState<string | null>(null);
  const activePlate = GALLERY_PLATES.find((p) => p.id === activeId);

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 adlon-fade-in">
      <PageHeader eyebrow={t.navGallery} title={t.galleryTitle} intro={t.galleryIntro} />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {GALLERY_PLATES.map((plate, i) => (
          <figure
            key={plate.id}
            className={`group bg-[#FFFFFF] border border-[#1E1B18]/10 cursor-pointer ${
              i === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
            }`}
            onClick={() => {
              triggerHaptic('light');
              setActiveId(plate.id);
            }}
          >
            <LuxuryImage
              src={plate.image}
              alt={plate[lang]}
              className={i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}
              imgClassName={`${plate.cropClass} transition-transform duration-500 group-hover:scale-[1.03]`}
            />
            <figcaption className="px-5 py-4 font-serif italic text-sm text-[#5A5248]">
              {plate[lang]}
            </figcaption>
          </figure>
        ))}
      </div>

      {activePlate && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveId(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            aria-label={t.closeLabel}
            onClick={() => setActiveId(null)}
            className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:text-[#CBB27F]"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full bg-[#171512] border border-white/15"
          >
            <LuxuryImage
              src={activePlate.image}
              alt={activePlate[lang]}
              className="aspect-[16/10] w-full"
              imgClassName={activePlate.cropClass}
            />
            <p className="px-6 py-4 font-serif italic text-base text-[#F6F2EA]/90">
              {activePlate[lang]}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------------- Modify or Cancel Booking ---------------- */
export function ModifyBookingView({
  lang,
  bookings,
  onUpdateBookingStatus,
}: {
  lang: Language;
  bookings: BookingRecord[];
  onUpdateBookingStatus: (id: string, action: 'modify' | 'upgrade' | 'cancel') => void;
}) {
  const t = TRANSLATIONS[lang];
  const [resCode, setResCode] = useState(bookings[0]?.id ?? '');
  const [lastName, setLastName] = useState('');
  const [action, setAction] = useState<'modify' | 'upgrade' | 'cancel'>('modify');
  const [notes, setNotes] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    triggerHaptic('medium');
    const cleanCode = resCode.trim().toUpperCase();
    onUpdateBookingStatus(cleanCode, action);
    sendTelegramPayload({
      type: 'reservation_update',
      confirmationNumber: cleanCode,
      lastName: lastName.trim(),
      action,
      notes: notes.trim(),
      lang,
    });
    notifyHapticSuccess();
    setMessage(
      lang === 'de'
        ? `Ihre Anfrage für Reservierung ${cleanCode} wurde an den Adlon-Concierge übermittelt.`
        : `Your update request for reservation ${cleanCode} has been logged with the Adlon Concierge.`,
    );
  };

  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-12 sm:py-16 adlon-fade-in">
      <PageHeader eyebrow={t.navModify} title={t.modifyTitle} intro={t.modifyIntro} />

      <form
        onSubmit={handleSubmit}
        className="bg-[#FFFFFF] border border-[#1E1B18]/12 p-6 sm:p-8 space-y-5"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
              {t.resCodeLabel}
            </span>
            <input
              type="text"
              required
              placeholder="ADL-2026-8841"
              value={resCode}
              onChange={(e) => setResCode(e.target.value)}
              className="w-full min-h-[46px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] tabular-nums focus:outline-none focus:border-[#9A7B3E]"
            />
          </label>
          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
              {t.lastNameLabel}
            </span>
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full min-h-[46px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
            />
          </label>
        </div>

        <label className="block">
          <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
            {t.actionLabel}
          </span>
          <select
            value={action}
            onChange={(e) => setAction(e.target.value as 'modify' | 'upgrade' | 'cancel')}
            className="w-full min-h-[46px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
          >
            <option value="modify">{t.optModify}</option>
            <option value="upgrade">{t.optUpgrade}</option>
            <option value="cancel">{t.optCancel}</option>
          </select>
        </label>

        <label className="block">
          <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
            {t.modifyNotesLabel}
          </span>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
          />
        </label>

        <button
          type="submit"
          className="w-full min-h-[48px] bg-[#9A7B3E] hover:bg-[#836731] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
        >
          {t.submitRequestBtn}
        </button>

        {message && (
          <div className="p-4 bg-[#F6F2EA] border border-[#9A7B3E]/40 flex items-start gap-2.5 text-sm text-[#1E1B18]">
            <CheckCircle2 className="w-4 h-4 text-[#9A7B3E] shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}
      </form>

      {bookings.length > 0 && (
        <div className="mt-10">
          <h2 className="font-serif text-2xl text-[#1E1B18] mb-4">{t.recentRequestsTitle}</h2>
          <div className="bg-[#FFFFFF] border border-[#1E1B18]/10 divide-y divide-[#1E1B18]/10">
            {bookings.map((b) => (
              <div
                key={b.id}
                className="p-5 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#9A7B3E] tabular-nums">
                    {b.id} · {b.status}
                  </p>
                  <p className="font-serif text-xl text-[#1E1B18] mt-0.5">{b.subject}</p>
                  <p className="text-xs text-[#5A5248] mt-1 tabular-nums">
                    {b.checkIn}
                    {b.checkOut ? ` – ${b.checkOut}` : ''} · {b.guests}{' '}
                    {lang === 'de' ? 'Gäste' : 'guests'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setResCode(b.id)}
                  className="text-xs font-semibold tracking-[0.1em] uppercase text-[#1E1B18] underline underline-offset-4 hover:text-[#9A7B3E]"
                >
                  {lang === 'de' ? 'Auswählen' : 'Select'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------------- Kempinski Loyalty ---------------- */
export function LoyaltyView({ lang, onStartBooking }: CommonProps) {
  const t = TRANSLATIONS[lang];
  const tiers = LOYALTY_TIERS[lang];

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 adlon-fade-in">
      <PageHeader eyebrow={t.navLoyalty} title={t.loyaltyTitle} intro={t.loyaltyIntro} />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#1E1B18]/12 bg-[#FFFFFF]">
        {tiers.map((item) => (
          <div
            key={item.tier}
            className="p-7 border-r border-b border-[#1E1B18]/12 flex flex-col justify-between"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9A7B3E]">
                {item.tier}
              </p>
              <p className="mt-3 font-serif text-4xl text-[#1E1B18] tabular-nums">{item.earn}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#5A5248]">{item.perk}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <button
          type="button"
          onClick={() => onStartBooking('stay')}
          className="min-h-[48px] px-7 bg-[#9A7B3E] hover:bg-[#836731] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
        >
          {t.bookMemberBtn}
        </button>
      </div>
    </section>
  );
}

/* ---------------- Press Room ---------------- */
export function PressView({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];
  const items = PRESS_ITEMS[lang];

  return (
    <section className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 adlon-fade-in">
      <PageHeader eyebrow={t.navPress} title={t.pressTitle} intro={t.pressIntro} />
      <div className="divide-y divide-[#1E1B18]/12 border-y border-[#1E1B18]/12">
        {items.map((item) => (
          <article key={item.title} className="py-8">
            <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#9A7B3E]">
              {item.date} · {item.category}
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#1E1B18]">{item.title}</h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5A5248] max-w-2xl">
              {item.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Careers ---------------- */
export function CareersView({ lang, onStartBooking }: CommonProps) {
  const t = TRANSLATIONS[lang];
  const jobs = CAREERS_LIST[lang];

  return (
    <section className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 adlon-fade-in">
      <PageHeader eyebrow={t.navCareers} title={t.careersTitle} intro={t.careersIntro} />
      <div className="bg-[#FFFFFF] border border-[#1E1B18]/10 divide-y divide-[#1E1B18]/10">
        {jobs.map((job) => (
          <div
            key={job.role}
            className="p-6 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9A7B3E]">
                {job.dept} · {job.type}
              </p>
              <h2 className="mt-1 font-serif text-2xl text-[#1E1B18]">{job.role}</h2>
            </div>
            <button
              type="button"
              onClick={() => onStartBooking('event', job.role)}
              className="min-h-[42px] px-5 border border-[#1E1B18]/25 hover:border-[#1E1B18] text-[#1E1B18] text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
            >
              {t.applyBtn}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Voucher Shop ---------------- */
export function VouchersView({
  lang,
  onBookingCreated,
}: {
  lang: Language;
  onBookingCreated: (record: BookingRecord) => void;
}) {
  const t = TRANSLATIONS[lang];
  const [selectedId, setSelectedId] = useState(VOUCHERS_CATALOG[0].id);
  const [recipient, setRecipient] = useState('');
  const [delivery, setDelivery] = useState<'digital' | 'box'>('digital');
  const [amount, setAmount] = useState(250);
  const [dedication, setDedication] = useState('');
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const selected = VOUCHERS_CATALOG.find((v) => v.id === selectedId) ?? VOUCHERS_CATALOG[0];
  const finalPrice = selected.isVariable ? amount : selected.price;

  const handleOrder = (e: FormEvent) => {
    e.preventDefault();
    triggerHaptic('medium');
    const code = `ADL-GIFT-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: BookingRecord = {
      id: code,
      createdAt: new Date().toISOString(),
      service: 'voucher',
      subject: `${selected[lang].name} (${recipient.trim()})`,
      guests: 1,
      notes: `${delivery === 'box' ? t.deliveryBox : t.deliveryDigital}${dedication.trim() ? ` — ${dedication.trim()}` : ''}`,
      estimatedTotal: `€${finalPrice}`,
      status: 'pending',
    };
    onBookingCreated(record);
    sendTelegramPayload({ type: 'voucher_order', lang, ...record });
    notifyHapticSuccess();
    setConfirmation(
      lang === 'de'
        ? `Gutschein-Anfrage ${code} (€${finalPrice}) für ${recipient.trim()} wurde gespeichert.`
        : `Voucher request ${code} (€${finalPrice}) for ${recipient.trim()} has been recorded.`,
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 adlon-fade-in">
      <PageHeader eyebrow={t.navVouchers} title={t.vouchersTitle} intro={t.vouchersIntro} />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
          {VOUCHERS_CATALOG.map((v) => {
            const active = v.id === selectedId;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  setSelectedId(v.id);
                  setConfirmation(null);
                }}
                className={`text-left p-6 bg-[#FFFFFF] border transition-colors flex flex-col justify-between ${
                  active ? 'border-[#9A7B3E]' : 'border-[#1E1B18]/12 hover:border-[#1E1B18]/40'
                }`}
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#9A7B3E]">
                    {v[lang].meta}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl text-[#1E1B18]">{v[lang].name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5248]">
                    {v[lang].description}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-[#1E1B18]/10 font-serif text-2xl text-[#1E1B18] tabular-nums">
                  {v.isVariable ? `${lang === 'de' ? 'Ab' : 'From'} €150` : `€${v.price}`}
                </p>
              </button>
            );
          })}
        </div>

        <form
          onSubmit={handleOrder}
          className="lg:col-span-5 bg-[#FFFFFF] border border-[#1E1B18]/12 p-6 sm:p-8 space-y-4"
        >
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9A7B3E]">
            {selected[lang].name}
          </p>

          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
              {t.voucherRecipientLabel}
            </span>
            <input
              type="text"
              required
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full min-h-[44px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
            />
          </label>

          {selected.isVariable && (
            <label className="block">
              <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
                {t.voucherAmountLabel}
              </span>
              <input
                type="number"
                min={150}
                max={5000}
                step={50}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full min-h-[44px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] tabular-nums focus:outline-none focus:border-[#9A7B3E]"
              />
            </label>
          )}

          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
              {t.voucherDeliveryLabel}
            </span>
            <select
              value={delivery}
              onChange={(e) => setDelivery(e.target.value as 'digital' | 'box')}
              className="w-full min-h-[44px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
            >
              <option value="digital">{t.deliveryDigital}</option>
              <option value="box">{t.deliveryBox}</option>
            </select>
          </label>

          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
              {t.voucherMessageLabel}
            </span>
            <textarea
              rows={2}
              value={dedication}
              onChange={(e) => setDedication(e.target.value)}
              className="w-full p-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
            />
          </label>

          <div className="pt-3 border-t border-[#1E1B18]/10 flex items-baseline justify-between">
            <span className="text-sm text-[#5A5248]">{t.estimateLabel}</span>
            <span className="font-serif text-3xl text-[#1E1B18] tabular-nums">€{finalPrice}</span>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] bg-[#9A7B3E] hover:bg-[#836731] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
          >
            {t.orderVoucherBtn}
          </button>

          {confirmation && (
            <div className="p-3.5 bg-[#F6F2EA] border border-[#9A7B3E]/40 text-xs text-[#1E1B18]">
              {confirmation}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

/* ---------------- Guest Reviews ---------------- */
export function ReviewsView({
  lang,
  reviews,
  onAddReview,
}: {
  lang: Language;
  reviews: GuestReview[];
  onAddReview: (review: GuestReview) => void;
}) {
  const t = TRANSLATIONS[lang];
  const [author, setAuthor] = useState('');
  const [origin, setOrigin] = useState('');
  const [title, setTitle] = useState('');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(5);

  const avg = reviews.length
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '5.0';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    triggerHaptic('medium');
    onAddReview({
      id: `rev-user-${Date.now()}`,
      author: author.trim(),
      origin: origin.trim() || 'Berlin, Germany',
      stayContext: lang === 'de' ? 'Verifizierter Aufenthalt' : 'Verified Stay',
      rating,
      title: title.trim(),
      quote: quote.trim(),
      date: new Date().toISOString().split('T')[0],
    });
    setAuthor('');
    setOrigin('');
    setTitle('');
    setQuote('');
    setRating(5);
    notifyHapticSuccess();
  };

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 adlon-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
        <PageHeader eyebrow={t.navReviews} title={t.reviewsTitle} intro={t.reviewsIntro} />
        <div className="pb-10 flex items-baseline gap-3">
          <span className="font-serif text-5xl text-[#1E1B18] tabular-nums">{avg}</span>
          <span className="text-xs uppercase tracking-[0.12em] text-[#5A5248] tabular-nums">
            / 5 · {reviews.length} {lang === 'de' ? 'Einträge' : 'reviews'}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="bg-[#FFFFFF] border border-[#1E1B18]/10 p-6 sm:p-8"
            >
              <div className="flex items-center gap-1 text-[#9A7B3E]">
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <h2 className="mt-3 font-serif text-2xl text-[#1E1B18]">{rev.title}</h2>
              <p className="mt-3 font-serif italic text-lg leading-relaxed text-[#5A5248]">
                “{rev.quote}”
              </p>
              <p className="mt-4 pt-4 border-t border-[#1E1B18]/10 text-xs text-[#5A5248]">
                <strong className="font-semibold text-[#1E1B18]">{rev.author}</strong> ·{' '}
                {rev.origin} · {rev.stayContext}
              </p>
            </article>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-[#FFFFFF] border border-[#1E1B18]/12 p-6 sm:p-8 space-y-4"
        >
          <h2 className="font-serif text-2xl text-[#1E1B18]">{t.leaveReviewTitle}</h2>

          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
              {t.reviewNameLabel}
            </span>
            <input
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full min-h-[44px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
                {t.reviewOriginLabel}
              </span>
              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full min-h-[44px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
              />
            </label>
            <label className="block">
              <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
                {t.reviewRatingLabel}
              </span>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full min-h-[44px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] tabular-nums focus:outline-none focus:border-[#9A7B3E]"
              >
                {[5, 4, 3].map((s) => (
                  <option key={s} value={s}>
                    {s} / 5
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
              {t.reviewTitleLabel}
            </span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full min-h-[44px] px-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
            />
          </label>

          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1E1B18] mb-1.5">
              {t.reviewBodyLabel}
            </span>
            <textarea
              rows={3}
              required
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className="w-full p-3.5 bg-[#F6F2EA] border border-[#1E1B18]/15 text-sm text-[#1E1B18] focus:outline-none focus:border-[#9A7B3E]"
            />
          </label>

          <button
            type="submit"
            className="w-full min-h-[46px] bg-[#1E1B18] hover:bg-[#332E29] text-[#F6F2EA] text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
          >
            {t.publishReviewBtn}
          </button>
        </form>
      </div>
    </section>
  );
}
