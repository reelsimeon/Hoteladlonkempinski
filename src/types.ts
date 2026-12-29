export type Language = 'en' | 'de';

export type RouteId =
  | 'overview'
  | 'rooms'
  | 'dining'
  | 'spa'
  | 'meetings'
  | 'weddings'
  | 'gallery'
  | 'modify'
  | 'loyalty'
  | 'press'
  | 'careers'
  | 'vouchers'
  | 'reviews'
  | 'book';

export interface CookiePreferences {
  necessary: boolean;
  preferences: boolean;
  statistics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export interface BookingRecord {
  id: string;
  createdAt: string;
  service: 'stay' | 'dining' | 'spa' | 'event' | 'voucher';
  subject: string;
  checkIn?: string;
  checkOut?: string;
  guests: number;
  promoCode?: string;
  notes?: string;
  estimatedTotal?: string;
  status: 'pending' | 'modified' | 'cancelled';
}

export interface GuestReview {
  id: string;
  author: string;
  origin: string;
  stayContext: string;
  rating: number;
  title: string;
  quote: string;
  date: string;
}

export interface RoomItem {
  id: string;
  category: 'room' | 'suite';
  sizeSqm: number;
  viewKey: 'pariser' | 'courtyard' | 'linden' | 'panoramic';
  nightlyRate: number | null;
  image: string;
  en: {
    name: string;
    meta: string;
    description: string;
    highlights: string[];
  };
  de: {
    name: string;
    meta: string;
    description: string;
    highlights: string[];
  };
}

export interface DiningItem {
  id: string;
  image: string;
  en: {
    name: string;
    meta: string;
    description: string;
    hours: string;
  };
  de: {
    name: string;
    meta: string;
    description: string;
    hours: string;
  };
}

export interface VoucherItem {
  id: string;
  price: number;
  isVariable?: boolean;
  en: {
    name: string;
    meta: string;
    description: string;
  };
  de: {
    name: string;
    meta: string;
    description: string;
  };
}
