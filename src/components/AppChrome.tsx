import { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Compass,
  Menu,
  Sparkles,
  Utensils,
  X,
  BedDouble,
  CalendarCheck,
} from 'lucide-react';
import { NAV_ROUTES, TRANSLATIONS } from '../data/content';
import { triggerHaptic } from '../lib/telegram';
import type { Language, RouteId } from '../types';
import { BrandCrest } from './BrandCrest';

interface AppChromeProps {
  lang: Language;
  route: RouteId;
  drawerOpen: boolean;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (route: RouteId) => void;
  onDrawerOpenChange: (open: boolean) => void;
  onOpenCookies: () => void;
}

export function SecurityNotice({ lang }: { lang: Language }) {
  const [open, setOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  return (
    <div className="bg-[#F6F2EA] border-b border-[#1E1B18]/12">
      <button
        type="button"
        onClick={() => {
          triggerHaptic('light');
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        className="w-full min-h-[38px] px-4 py-2 flex items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1E1B18] hover:bg-[#EDE7DA]/70 transition-colors"
      >
        <span className="truncate">{t.securityTitle}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="max-w-2xl mx-auto px-5 pb-4 pt-1 text-center text-xs leading-relaxed text-[#5A5248] adlon-fade-in">
          {t.securityBody}
        </div>
      )}
    </div>
  );
}

export function AppHeader({
  lang,
  route,
  onLanguageChange,
  onNavigate,
  onDrawerOpenChange,
}: Pick<
  AppChromeProps,
  'lang' | 'route' | 'onLanguageChange' | 'onNavigate' | 'onDrawerOpenChange'
>) {
  const t = TRANSLATIONS[lang];
  const desktopNav: Array<{ id: RouteId; label: string }> = [
    { id: 'overview', label: t.tabOverview },
    { id: 'rooms', label: t.tabSuites },
    { id: 'dining', label: t.tabDining },
    { id: 'spa', label: t.tabSpa },
    { id: 'gallery', label: t.navGallery },
  ];

  return (
    <header className="sticky top-0 z-40 h-14 bg-[#171512]/95 backdrop-blur-md text-[#F6F2EA] border-b border-white/10">
      <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Drawer button + single-line brand wordmark */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
          <button
            type="button"
            aria-label={t.menuLabel}
            onClick={() => {
              triggerHaptic('light');
              onDrawerOpenChange(true);
            }}
            className="min-w-[44px] min-h-[44px] -ml-1.5 flex items-center justify-center text-[#F6F2EA] hover:text-[#CBB27F] transition-colors shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#CBB27F]"
          >
            <BrandCrest className="w-7 h-5 text-[#CBB27F] shrink-0" />
            <span className="font-serif text-[17px] sm:text-lg tracking-[0.03em] leading-none text-[#F6F2EA]">
              Adlon Kempinski
            </span>
          </button>
        </div>

        {/* Center: Desktop primary links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium tracking-[0.02em]"
        >
          {desktopNav.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 border-b transition-colors ${
                  active
                    ? 'text-[#CBB27F] border-[#CBB27F]'
                    : 'text-[#F6F2EA]/80 border-transparent hover:text-[#F6F2EA] hover:border-white/40'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Language switch + Book CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="hidden sm:inline-flex items-center border border-white/25"
          >
            {(['en', 'de'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onLanguageChange(code)}
                className={`px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                  lang === code
                    ? 'bg-[#F6F2EA] text-[#171512]'
                    : 'text-[#F6F2EA]/75 hover:text-[#F6F2EA]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('book')}
            className="min-h-[38px] px-4 sm:px-5 bg-[#9A7B3E] hover:bg-[#836731] text-white text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0"
          >
            {t.bookBtn}
          </button>
        </div>
      </div>
    </header>
  );
}

export function NavigationDrawer({
  lang,
  route,
  drawerOpen,
  onLanguageChange,
  onNavigate,
  onDrawerOpenChange,
  onOpenCookies,
}: AppChromeProps) {
  const t = TRANSLATIONS[lang];

  return (
    <>
      <div
        onClick={() => onDrawerOpenChange(false)}
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] transition-opacity duration-200 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        aria-label="Hotel navigation"
        aria-hidden={!drawerOpen}
        className={`fixed top-0 left-0 bottom-0 z-50 w-[min(88vw,360px)] bg-[#171512] text-[#F6F2EA] flex flex-col border-r border-white/10 transition-transform duration-300 ease-out pb-safe ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-6 py-5 flex items-center justify-between border-b border-white/12">
          <div className="flex items-center gap-3">
            <BrandCrest className="w-8 h-6 text-[#CBB27F]" />
            <div>
              <p className="font-serif text-lg leading-none text-[#F6F2EA]">
                Hotel Adlon Kempinski
              </p>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#CBB27F] mt-1">
                Berlin
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label={t.closeLabel}
            onClick={() => onDrawerOpenChange(false)}
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-[#F6F2EA]/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile language toggle inside drawer */}
        <div className="px-6 py-3 flex items-center justify-between border-b border-white/10 sm:hidden">
          <span className="text-xs text-[#F6F2EA]/65">Language / Sprache</span>
          <div className="inline-flex border border-white/25">
            {(['en', 'de'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onLanguageChange(code)}
                className={`min-h-[34px] px-3 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                  lang === code ? 'bg-[#F6F2EA] text-[#171512]' : 'text-[#F6F2EA]/75'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-3">
          <ul>
            {NAV_ROUTES.map((item) => {
              const active = route === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      onDrawerOpenChange(false);
                    }}
                    className={`w-full min-h-[48px] px-3 flex items-center justify-between text-left text-[13px] tracking-[0.02em] border-b border-white/8 transition-colors ${
                      active
                        ? 'text-[#CBB27F] font-semibold'
                        : 'text-[#F6F2EA]/85 hover:text-white'
                    }`}
                  >
                    <span>{t[item.labelKey]}</span>
                    <ChevronRight className="w-4 h-4 opacity-50 shrink-0" />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="px-6 py-4 border-t border-white/12 text-xs text-[#F6F2EA]/60 space-y-2">
          <p>Unter den Linden 77 · 10117 Berlin</p>
          <button
            type="button"
            onClick={() => {
              onDrawerOpenChange(false);
              onOpenCookies();
            }}
            className="text-[#CBB27F] hover:text-[#F6F2EA] underline underline-offset-4 transition-colors"
          >
            {t.cookieSettingsBtn}
          </button>
        </div>
      </aside>
    </>
  );
}

export function BottomTabBar({
  lang,
  route,
  onNavigate,
}: Pick<AppChromeProps, 'lang' | 'route' | 'onNavigate'>) {
  const t = TRANSLATIONS[lang];
  const tabs: Array<{ id: RouteId; label: string; Icon: typeof Compass }> = [
    { id: 'overview', label: t.tabOverview, Icon: Compass },
    { id: 'rooms', label: t.tabSuites, Icon: BedDouble },
    { id: 'dining', label: t.tabDining, Icon: Utensils },
    { id: 'spa', label: t.tabSpa, Icon: Sparkles },
    { id: 'book', label: t.bookBtn, Icon: CalendarCheck },
  ];

  return (
    <nav
      aria-label="Quick navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#1E1B18]/12 pb-safe"
    >
      <div className="grid grid-cols-5 h-[58px]">
        {tabs.map(({ id, label, Icon }) => {
          const active = route === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors ${
                active ? 'text-[#9A7B3E]' : 'text-[#5A5248] hover:text-[#1E1B18]'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.2 : 1.7} />
              <span className="text-[10px] font-medium tracking-[0.02em] leading-none truncate max-w-[68px]">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
