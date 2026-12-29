import { ArrowUpRight } from 'lucide-react';
import { HOTEL_IMAGES, NAV_ROUTES, TRANSLATIONS } from '../data/content';
import { getTelegramUser } from '../lib/telegram';
import type { Language, RouteId } from '../types';
import { LuxuryImage } from './LuxuryImage';

interface OverviewViewProps {
  lang: Language;
  onNavigate: (route: RouteId) => void;
}

export function OverviewView({ lang, onNavigate }: OverviewViewProps) {
  const t = TRANSLATIONS[lang];
  const tgUser = getTelegramUser();

  const highlights = [
    {
      route: 'rooms' as RouteId,
      image: HOTEL_IMAGES.suiteView,
      kicker: '385 Rooms & Suites',
      title: t.navRooms,
      desc:
        lang === 'de'
          ? 'Mahagoni-Interieurs, Marmorbäder und Blick auf den Pariser Platz.'
          : 'Mahogany interiors, marble baths, and views across Pariser Platz.',
    },
    {
      route: 'dining' as RouteId,
      image: HOTEL_IMAGES.fineDining,
      kicker: 'Lorenz Adlon Esszimmer',
      title: t.navDining,
      desc:
        lang === 'de'
          ? 'Michelin-Stern Fine Dining sowie die legendäre Elephant Bar.'
          : 'Michelin-starred dining alongside the iconic Lobby Lounge & Elephant Bar.',
    },
    {
      route: 'spa' as RouteId,
      image: HOTEL_IMAGES.spaPool,
      kicker: '06:30 – 22:00',
      title: t.navSpa,
      desc:
        lang === 'de'
          ? 'Neoklassizistischer Innenpool, Saunen und Private Spa Suites.'
          : 'Neoclassical limestone indoor pool, saunas, and private spa suites.',
    },
  ];

  return (
    <div className="adlon-fade-in">
      {/* Hero Section */}
      <section className="relative min-h-[72vh] lg:min-h-[78vh] flex items-end overflow-hidden bg-[#171512]">
        <img
          src={HOTEL_IMAGES.grandStaircase}
          alt="Hotel Adlon Kempinski Berlin grand marble staircase"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171512]/90 via-[#171512]/42 to-[#171512]/25"
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-24 text-[#F6F2EA]">
          <p className="text-xs sm:text-[13px] tracking-[0.18em] uppercase text-[#CBB27F] font-medium">
            {tgUser?.first_name
              ? `${t.heroWelcomePrefix}, ${tgUser.first_name} · Berlin`
              : t.heroEyebrow}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.65rem,6vw,4.75rem)] font-normal leading-[1.03] tracking-[0.01em] max-w-3xl">
            {t.heroHeadline}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#F6F2EA]/85 leading-relaxed max-w-xl">
            {t.heroSub}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="min-h-[48px] px-7 bg-[#9A7B3E] hover:bg-[#836731] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap"
            >
              {t.heroBookCta}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="min-h-[48px] px-7 border border-[#F6F2EA]/65 hover:bg-[#F6F2EA] hover:text-[#171512] text-[#F6F2EA] text-xs font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap"
            >
              {t.heroExploreCta}
            </button>
          </div>
        </div>
      </section>

      {/* Editorial Introduction + Key Figures Strip */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7B3E]">
              {t.overviewEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-normal leading-[1.1] text-[#1E1B18]">
              {t.overviewTitle}
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[15px] sm:text-base leading-[1.8] text-[#5A5248] max-w-2xl">
              {t.overviewDesc}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-[#1E1B18]/12 divide-y lg:divide-y-0 lg:divide-x divide-[#1E1B18]/12">
          <div className="py-6 lg:px-6 first:pl-0">
            <p className="font-serif text-4xl text-[#1E1B18] tabular-nums">385</p>
            <p className="mt-1 text-xs tracking-[0.12em] uppercase text-[#5A5248]">
              {t.statRoomsLabel}
            </p>
          </div>
          <div className="py-6 px-4 lg:px-6">
            <p className="font-serif text-4xl text-[#1E1B18] tabular-nums">2</p>
            <p className="mt-1 text-xs tracking-[0.12em] uppercase text-[#5A5248]">
              {t.statDiningLabel}
            </p>
          </div>
          <div className="py-6 lg:px-6">
            <p className="font-serif text-4xl text-[#1E1B18] tabular-nums">5★</p>
            <p className="mt-1 text-xs tracking-[0.12em] uppercase text-[#5A5248]">
              {t.statHeritageLabel}
            </p>
          </div>
          <div className="py-6 px-4 lg:px-6">
            <p className="font-serif text-4xl text-[#1E1B18] tabular-nums">900</p>
            <p className="mt-1 text-xs tracking-[0.12em] uppercase text-[#5A5248]">
              {t.statSpaLabel}
            </p>
          </div>
        </div>
      </section>

      {/* Brandenburg Gate Signature Split */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="grid lg:grid-cols-2 items-stretch bg-[#FFFFFF] border border-[#1E1B18]/10">
          <LuxuryImage
            src={HOTEL_IMAGES.brandenburgGate}
            alt="Illuminated Brandenburg Gate on Pariser Platz at dusk"
            className="min-h-[300px] sm:min-h-[380px] lg:min-h-full"
            imgClassName="object-cover object-[22%_60%] scale-[1.58] origin-[0%_48%]"
          />
          <div className="p-7 sm:p-10 lg:p-14 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7B3E]">
              {t.gateEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal leading-[1.12] text-[#1E1B18]">
              {t.gateTitle}
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-[1.78] text-[#5A5248] max-w-lg">
              {t.gateDesc}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="min-h-[44px] px-6 bg-[#1E1B18] hover:bg-[#332E29] text-[#F6F2EA] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                {t.viewGalleryBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dining')}
                className="min-h-[44px] px-6 border border-[#1E1B18]/25 hover:border-[#1E1B18] text-[#1E1B18] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                {t.viewDiningBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Three Signature Experiences */}
      <section className="bg-[#EDE7DA]/55 border-y border-[#1E1B18]/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1E1B18]">
              {t.signaturePreviewTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {highlights.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="group text-left bg-[#FFFFFF] border border-[#1E1B18]/10 flex flex-col transition-colors hover:border-[#9A7B3E]"
              >
                <LuxuryImage
                  src={item.image}
                  alt={item.title}
                  className="aspect-[4/3] w-full"
                />
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#9A7B3E]">
                    {item.kicker}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#1E1B18] group-hover:text-[#9A7B3E] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5248] flex-1">
                    {item.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#1E1B18]">
                    <span>{lang === 'de' ? 'Entdecken' : 'Explore'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 13-Section Concierge Directory (Clean Hairline Index) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7B3E]">
            {t.directoryTitle}
          </p>
          <p className="mt-1 font-serif text-3xl sm:text-4xl text-[#1E1B18]">
            {t.directorySub}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-[#1E1B18]/12">
          {NAV_ROUTES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="group min-h-[56px] px-2 py-4 flex items-center justify-between gap-4 border-b border-[#1E1B18]/12 text-left hover:bg-[#EDE7DA]/50 transition-colors"
            >
              <div className="flex items-baseline gap-3 min-w-0">
                <span className="text-[11px] font-medium text-[#9A7B3E] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-[#1E1B18] group-hover:text-[#9A7B3E] transition-colors truncate">
                  {t[item.labelKey]}
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#5A5248] group-hover:text-[#9A7B3E] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
