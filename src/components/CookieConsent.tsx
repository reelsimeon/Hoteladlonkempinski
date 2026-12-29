import { useState } from 'react';
import { ChevronRight, ShieldCheck, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/content';
import { triggerHaptic } from '../lib/telegram';
import type { CookiePreferences, Language } from '../types';

interface CookieConsentProps {
  lang: Language;
  savedPreferences: CookiePreferences | null;
  modalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onSave: (prefs: CookiePreferences) => void;
}

export function CookieConsent({
  lang,
  savedPreferences,
  modalOpen,
  onOpenModal,
  onCloseModal,
  onSave,
}: CookieConsentProps) {
  const t = TRANSLATIONS[lang];
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState(savedPreferences?.preferences ?? true);
  const [statistics, setStatistics] = useState(savedPreferences?.statistics ?? false);
  const [marketing, setMarketing] = useState(savedPreferences?.marketing ?? false);

  const commit = (mode: 'all' | 'selected' | 'necessary') => {
    triggerHaptic('light');
    onSave({
      necessary: true,
      preferences: mode === 'all' ? true : mode === 'necessary' ? false : preferences,
      statistics: mode === 'all' ? true : mode === 'necessary' ? false : statistics,
      marketing: mode === 'all' ? true : mode === 'necessary' ? false : marketing,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <>
      {/* Subtle non-blocking bottom bar until user makes a choice */}
      {!savedPreferences && !modalOpen && (
        <div
          role="region"
          aria-label={t.cookieTitle}
          className="fixed bottom-[66px] lg:bottom-4 left-3 right-3 lg:left-auto lg:right-6 lg:max-w-lg z-30 bg-[#FFFFFF] border border-[#1E1B18]/15 shadow-xl p-4 adlon-fade-in"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-[#9A7B3E] shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs leading-relaxed text-[#5A5248]">{t.cookieBannerText}</p>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => commit('all')}
                  className="px-3.5 py-2 bg-[#9A7B3E] hover:bg-[#836731] text-white text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors"
                >
                  {lang === 'de' ? 'Alle zulassen' : 'Allow all'}
                </button>
                <button
                  type="button"
                  onClick={() => commit('necessary')}
                  className="px-3.5 py-2 border border-[#1E1B18]/25 hover:border-[#1E1B18] text-[#1E1B18] text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors"
                >
                  {lang === 'de' ? 'Nur notwendige' : 'Necessary only'}
                </button>
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="px-2 py-2 text-xs font-medium text-[#5A5248] hover:text-[#1E1B18] underline underline-offset-4 transition-colors"
                >
                  {t.cookieCustomizeBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full GDPR Cookie Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onCloseModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] text-[#1E1B18] border-t-2 border-[#9A7B3E] sm:border sm:border-[#1E1B18]/15 shadow-2xl p-6 sm:p-8 pb-safe adlon-fade-in"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="cookie-modal-title" className="font-serif text-2xl sm:text-3xl font-medium">
                {t.cookieTitle}
              </h2>
              <button
                type="button"
                aria-label={t.closeLabel}
                onClick={onCloseModal}
                className="min-w-[40px] min-h-[40px] -mt-1 -mr-2 flex items-center justify-center text-[#5A5248] hover:text-[#1E1B18]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#5A5248]">
              {t.cookieText}{' '}
              <span>
                {t.cookiePrivacyPrefix}{' '}
                <button
                  type="button"
                  onClick={() => setShowDetails(true)}
                  className="text-[#9A7B3E] font-medium underline underline-offset-4 hover:text-[#836731]"
                >
                  {t.cookiePrivacyLink}
                </button>
                .
              </span>
            </p>

            <button
              type="button"
              onClick={() => setShowDetails((prev) => !prev)}
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#9A7B3E] hover:text-[#836731]"
            >
              <span>{showDetails ? t.hideDetails : t.showDetails}</span>
              <ChevronRight
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showDetails ? 'rotate-90' : ''
                }`}
              />
            </button>

            {showDetails && (
              <div className="mt-2 p-4 bg-[#F6F2EA] text-xs leading-relaxed text-[#5A5248] border border-[#1E1B18]/10 adlon-fade-in">
                {t.privacyDetailsBody}
              </div>
            )}

            <div className="mt-5 divide-y divide-[#1E1B18]/10 border-y border-[#1E1B18]/10">
              <label className="flex items-start justify-between gap-4 py-3.5">
                <div>
                  <span className="block text-sm font-medium text-[#1E1B18]">{t.ckNecessary}</span>
                  <span className="block text-xs text-[#5A5248] mt-0.5">{t.ckNecessaryDesc}</span>
                </div>
                <input
                  type="checkbox"
                  checked
                  disabled
                  className="mt-1 h-4 w-4 accent-[#9A7B3E]"
                />
              </label>

              <label className="flex items-start justify-between gap-4 py-3.5 cursor-pointer">
                <div>
                  <span className="block text-sm font-medium text-[#1E1B18]">{t.ckPreferences}</span>
                  <span className="block text-xs text-[#5A5248] mt-0.5">{t.ckPreferencesDesc}</span>
                </div>
                <input
                  type="checkbox"
                  checked={preferences}
                  onChange={(e) => setPreferences(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#9A7B3E]"
                />
              </label>

              <label className="flex items-start justify-between gap-4 py-3.5 cursor-pointer">
                <div>
                  <span className="block text-sm font-medium text-[#1E1B18]">{t.ckStatistics}</span>
                  <span className="block text-xs text-[#5A5248] mt-0.5">{t.ckStatisticsDesc}</span>
                </div>
                <input
                  type="checkbox"
                  checked={statistics}
                  onChange={(e) => setStatistics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#9A7B3E]"
                />
              </label>

              <label className="flex items-start justify-between gap-4 py-3.5 cursor-pointer">
                <div>
                  <span className="block text-sm font-medium text-[#1E1B18]">{t.ckMarketing}</span>
                  <span className="block text-xs text-[#5A5248] mt-0.5">{t.ckMarketingDesc}</span>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#9A7B3E]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => commit('all')}
                className="w-full min-h-[46px] bg-[#9A7B3E] hover:bg-[#836731] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                {t.allowAllCookies}
              </button>
              <button
                type="button"
                onClick={() => commit('selected')}
                className="w-full min-h-[46px] border border-[#1E1B18] hover:bg-[#1E1B18] hover:text-[#F6F2EA] text-[#1E1B18] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                {t.allowSelections}
              </button>
              <button
                type="button"
                onClick={() => commit('necessary')}
                className="w-full min-h-[44px] text-[#5A5248] hover:text-[#1E1B18] text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
              >
                {t.necessaryOnly}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
