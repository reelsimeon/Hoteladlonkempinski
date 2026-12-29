import type { Language } from '../types';

interface TelegramUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

interface TelegramWebApp {
  initDataUnsafe?: {
    user?: TelegramUser;
  };
  ready: () => void;
  expand: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  sendData?: (data: string) => void;
  HapticFeedback?: {
    impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
    notificationOccurred?: (type: 'error' | 'success' | 'warning') => void;
  };
  BackButton?: {
    show: () => void;
    hide: () => void;
    onClick: (cb: () => void) => void;
    offClick?: (cb: () => void) => void;
  };
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }
}

export function getTelegramWebApp(): TelegramWebApp | null {
  if (typeof window === 'undefined') return null;
  return window.Telegram?.WebApp ?? null;
}

export function initTelegramApp(): void {
  const tg = getTelegramWebApp();
  if (!tg) return;
  try {
    tg.ready();
    tg.expand();
    tg.setHeaderColor?.('#171512');
    tg.setBackgroundColor?.('#F6F2EA');
  } catch {
    // Graceful no-op outside full Telegram WebView context
  }
}

export function triggerHaptic(style: 'light' | 'medium' = 'light'): void {
  const tg = getTelegramWebApp();
  try {
    tg?.HapticFeedback?.impactOccurred(style);
  } catch {
    // Ignore on unsupported platforms
  }
}

export function notifyHapticSuccess(): void {
  const tg = getTelegramWebApp();
  try {
    tg?.HapticFeedback?.notificationOccurred?.('success');
  } catch {
    // Ignore on unsupported platforms
  }
}

export function getTelegramUser(): TelegramUser | null {
  return getTelegramWebApp()?.initDataUnsafe?.user ?? null;
}

export function detectInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('adlon_lang');
    if (saved === 'en' || saved === 'de') return saved;
  } catch {
    // Ignore storage errors
  }
  const tgLang = getTelegramUser()?.language_code;
  if (tgLang && tgLang.toLowerCase().startsWith('de')) return 'de';
  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('de')) {
    return 'de';
  }
  return 'en';
}

export function sendTelegramPayload(payload: Record<string, unknown>): boolean {
  const tg = getTelegramWebApp();
  if (tg && typeof tg.sendData === 'function') {
    try {
      tg.sendData(JSON.stringify(payload));
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export function syncTelegramBackButton(visible: boolean, onBack: () => void): () => void {
  const tg = getTelegramWebApp();
  if (!tg?.BackButton) return () => {};

  if (visible) tg.BackButton.show();
  else tg.BackButton.hide();

  tg.BackButton.onClick(onBack);
  return () => {
    tg.BackButton?.offClick?.(onBack);
  };
}
