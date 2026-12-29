import { useCallback, useEffect, useState } from 'react';
import { AppHeader, BottomTabBar, NavigationDrawer, SecurityNotice } from './components/AppChrome';
import { BookingView } from './components/BookingView';
import { BrandCrest } from './components/BrandCrest';
import { CookieConsent } from './components/CookieConsent';
import {
  CareersView,
  DiningView,
  GalleryView,
  LoyaltyView,
  MeetingsView,
  ModifyBookingView,
  PressView,
  ReviewsView,
  RoomsView,
  SpaView,
  VouchersView,
  WeddingsView,
} from './components/HospitalityViews';
import { OverviewView } from './components/OverviewView';
import { INITIAL_REVIEWS, NAV_ROUTES, TRANSLATIONS } from './data/content';
import {
  detectInitialLanguage,
  initTelegramApp,
  syncTelegramBackButton,
  triggerHaptic,
} from './lib/telegram';
import type { BookingRecord, CookiePreferences, GuestReview, Language, RouteId } from './types';

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => detectInitialLanguage());
  const [route, setRoute] = useState<RouteId>('overview');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences | null>(() =>
    readStored<CookiePreferences | null>('adlon_cookies_v1', null),
  );

  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    readStored<BookingRecord[]>('adlon_bookings_v1', []),
  );

  const [customReviews, setCustomReviews] = useState<Record<Language, GuestReview[]>>(() =>
    readStored<Record<Language, GuestReview[]>>('adlon_reviews_v1', { en: [], de: [] }),
  );

  const [bookingPreset, setBookingPreset] = useState<{
    service: BookingRecord['service'];
    subject?: string;
    nonce: number;
  }>({ service: 'stay', nonce: 0 });

  useEffect(() => {
    initTelegramApp();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('adlon_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigateTo = useCallback((next: RouteId) => {
    triggerHaptic('light');
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    return syncTelegramBackButton(route !== 'overview', () => navigateTo('overview'));
  }, [route, navigateTo]);

  const handleLanguageChange = (nextLang: Language) => {
    triggerHaptic('light');
    setLang(nextLang);
  };

  const handleStartBooking = (service: BookingRecord['service'], subject?: string) => {
    setBookingPreset((prev) => ({ service, subject, nonce: prev.nonce + 1 }));
    navigateTo('book');
  };

  const handleBookingCreated = (record: BookingRecord) => {
    setBookings((prev) => {
      const updated = [record, ...prev];
      try {
        window.localStorage.setItem('adlon_bookings_v1', JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  const handleUpdateBookingStatus = (id: string, action: 'modify' | 'upgrade' | 'cancel') => {
    setBookings((prev) => {
      const updated = prev.map((b) =>
        b.id === id
          ? { ...b, status: action === 'cancel' ? ('cancelled' as const) : ('modified' as const) }
          : b,
      );
      try {
        window.localStorage.setItem('adlon_bookings_v1', JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  const handleAddReview = (review: GuestReview) => {
    setCustomReviews((prev) => {
      const updated: Record<Language, GuestReview[]> = {
        ...prev,
        [lang]: [review, ...prev[lang]],
      };
      try {
        window.localStorage.setItem('adlon_reviews_v1', JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  const handleSaveCookies = (prefs: CookiePreferences) => {
    setCookiePrefs(prefs);
    setCookieModalOpen(false);
    try {
      window.localStorage.setItem('adlon_cookies_v1', JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
    setToast(TRANSLATIONS[lang].savedCookieNotice);
  };

  const t = TRANSLATIONS[lang];
  const mergedReviews = [...customReviews[lang], ...INITIAL_REVIEWS[lang]];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F2EA] text-[#1E1B18]">
      <SecurityNotice lang={lang} />

      <AppHeader
        lang={lang}
        route={route}
        onLanguageChange={handleLanguageChange}
        onNavigate={navigateTo}
        onDrawerOpenChange={setDrawerOpen}
      />

      <NavigationDrawer
        lang={lang}
        route={route}
        drawerOpen={drawerOpen}
        onLanguageChange={handleLanguageChange}
        onNavigate={navigateTo}
        onDrawerOpenChange={setDrawerOpen}
        onOpenCookies={() => setCookieModalOpen(true)}
      />

      <main className="flex-1 pb-[72px] lg:pb-0">
        {route === 'overview' && <OverviewView lang={lang} onNavigate={navigateTo} />}
        {route === 'rooms' && <RoomsView lang={lang} onStartBooking={handleStartBooking} />}
        {route === 'dining' && <DiningView lang={lang} onStartBooking={handleStartBooking} />}
        {route === 'spa' && <SpaView lang={lang} onStartBooking={handleStartBooking} />}
        {route === 'meetings' && <MeetingsView lang={lang} onStartBooking={handleStartBooking} />}
        {route === 'weddings' && <WeddingsView lang={lang} onStartBooking={handleStartBooking} />}
        {route === 'gallery' && <GalleryView lang={lang} />}
        {route === 'modify' && (
          <ModifyBookingView
            lang={lang}
            bookings={bookings}
            onUpdateBookingStatus={handleUpdateBookingStatus}
          />
        )}
        {route === 'loyalty' && <LoyaltyView lang={lang} onStartBooking={handleStartBooking} />}
        {route === 'press' && <PressView lang={lang} />}
        {route === 'careers' && <CareersView lang={lang} onStartBooking={handleStartBooking} />}
        {route === 'vouchers' && (
          <VouchersView lang={lang} onBookingCreated={handleBookingCreated} />
        )}
        {route === 'reviews' && (
          <ReviewsView lang={lang} reviews={mergedReviews} onAddReview={handleAddReview} />
        )}
        {route === 'book' && (
          <BookingView
            key={bookingPreset.nonce}
            lang={lang}
            initialService={bookingPreset.service}
            initialSubject={bookingPreset.subject}
            onBookingCreated={handleBookingCreated}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <footer className="bg-[#171512] text-[#F6F2EA]/75 border-t border-white/10 pb-[74px] lg:pb-0">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 text-[#F6F2EA]">
              <BrandCrest className="w-8 h-6 text-[#CBB27F]" />
              <span className="font-serif text-2xl tracking-[0.02em]">
                Hotel Adlon Kempinski Berlin
              </span>
            </div>
            <p className="mt-4 text-xs leading-relaxed">{t.footerAddress}</p>
            <p className="mt-1 text-xs leading-relaxed">{t.footerContact}</p>
            <button
              type="button"
              onClick={() => setCookieModalOpen(true)}
              className="mt-5 text-xs font-medium text-[#CBB27F] hover:text-[#F6F2EA] underline underline-offset-4 transition-colors"
            >
              {t.cookieSettingsBtn}
            </button>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-xs">
            {NAV_ROUTES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className="text-left py-1 hover:text-[#CBB27F] transition-colors"
              >
                {t[item.labelKey]}
              </button>
            ))}
          </div>
        </div>
      </footer>

      <BottomTabBar lang={lang} route={route} onNavigate={navigateTo} />

      <CookieConsent
        lang={lang}
        savedPreferences={cookiePrefs}
        modalOpen={cookieModalOpen}
        onOpenModal={() => setCookieModalOpen(true)}
        onCloseModal={() => setCookieModalOpen(false)}
        onSave={handleSaveCookies}
      />

      {toast && (
        <div
          role="status"
          className="fixed top-20 right-4 z-50 bg-[#171512] text-[#F6F2EA] border border-[#CBB27F]/50 px-4 py-2.5 text-xs shadow-lg adlon-fade-in"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
