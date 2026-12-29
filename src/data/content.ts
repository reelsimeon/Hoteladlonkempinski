import type { DiningItem, GuestReview, Language, RoomItem, RouteId, VoucherItem } from '../types';

export const HOTEL_IMAGES = {
  grandStaircase: '/src/assets/images/adlon_grand_staircase_1798570889756.jpg',
  brandenburgGate: '/src/assets/images/hero_brandenburg_adlon_1798570889051.jpg',
  suiteView: '/src/assets/images/adlon_suite_view_1798570890544.jpg',
  fineDining: '/src/assets/images/adlon_fine_dining_1798570890290.jpg',
  spaPool: '/src/assets/images/adlon_spa_pool_1798570890391.jpg',
} as const;

export const NAV_ROUTES: Array<{ id: RouteId; labelKey: string }> = [
  { id: 'overview', labelKey: 'navOverview' },
  { id: 'rooms', labelKey: 'navRooms' },
  { id: 'dining', labelKey: 'navDining' },
  { id: 'spa', labelKey: 'navSpa' },
  { id: 'meetings', labelKey: 'navMeetings' },
  { id: 'weddings', labelKey: 'navWeddings' },
  { id: 'gallery', labelKey: 'navGallery' },
  { id: 'modify', labelKey: 'navModify' },
  { id: 'loyalty', labelKey: 'navLoyalty' },
  { id: 'press', labelKey: 'navPress' },
  { id: 'careers', labelKey: 'navCareers' },
  { id: 'vouchers', labelKey: 'navVouchers' },
  { id: 'reviews', labelKey: 'navReviews' },
];

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    securityTitle: 'Reservation Security Notice',
    securityBody:
      'For your protection, Hotel Adlon Kempinski Berlin never requests credit card details or wire transfers through unverified messaging links. Always verify official booking confirmations directly inside this mini app or via kempinski.com.',
    bookBtn: 'Book',
    menuLabel: 'Menu',
    closeLabel: 'Close',
    heroWelcomePrefix: 'Welcome back',
    heroEyebrow: 'Pariser Platz · Unter den Linden 77 · Berlin',
    heroHeadline: 'The Home of Timeless Luxury',
    heroSub:
      'Facing the Brandenburg Gate in the heart of Berlin, five-star grandeur meets serene contemporary hospitality.',
    heroBookCta: 'Reserve Your Stay',
    heroExploreCta: 'Explore Suites',
    overviewEyebrow: 'Hotel Adlon Kempinski Berlin',
    overviewTitle: 'In the Heart of Berlin',
    overviewDesc:
      'In the heart of Berlin, facing the Brandenburg Gate and only a few steps from the government district, you will find the legendary five-star luxury Hotel Adlon Kempinski Berlin. With a total of 385 elegant rooms and suites, two top-tier restaurants, including the Michelin-starred Lorenz Adlon Esszimmer, and a spacious spa, the hotel meets the highest demands of even the most discerning guests.',
    statRoomsLabel: 'Rooms & Suites',
    statDiningLabel: 'Top Restaurants',
    statHeritageLabel: 'Luxury Heritage',
    statSpaLabel: 'Sq m Sanctuary',
    gateEyebrow: 'Signature Location',
    gateTitle: 'Facing the Brandenburg Gate',
    gateDesc:
      'Step outside onto Pariser Platz with Berlin’s most celebrated neoclassical monument immediately before you. From private chauffeur arrivals to candlelit evenings overlooking the illuminated square, every moment carries unmistakable heritage.',
    viewGalleryBtn: 'Explore Gallery',
    viewDiningBtn: 'Restaurants & Bars',
    signaturePreviewTitle: 'Experiences at the Adlon',
    directoryTitle: 'Concierge Directory',
    directorySub: 'Direct access to every service and department.',
    tabOverview: 'Overview',
    tabSuites: 'Suites',
    tabDining: 'Dining',
    tabSpa: 'Spa',
    navOverview: 'Overview',
    navRooms: 'Rooms & Suites',
    navDining: 'Restaurants & Bars',
    navSpa: 'Luxury Spa',
    navMeetings: 'Meetings & Events',
    navWeddings: 'Weddings',
    navGallery: 'Gallery',
    navModify: 'Modify or cancel your booking',
    navLoyalty: 'Kempinski Loyalty',
    navPress: 'Press Room',
    navCareers: 'Careers',
    navVouchers: 'Voucher Shop',
    navReviews: 'Guest Reviews',
    roomsTitle: '385 Elegant Rooms & Suites',
    roomsIntro:
      'Crafted with fine mahogany, veined marble baths, and tranquil views toward Pariser Platz, Unter den Linden, or the inner courtyard.',
    filterAll: 'All',
    filterRooms: 'Rooms',
    filterSuites: 'Suites',
    perNight: 'per night',
    uponRequest: 'Upon request',
    reserveBtn: 'Reserve',
    diningTitle: 'Culinary Excellence at the Adlon',
    diningIntro:
      'Two top-tier restaurants, including the Michelin-starred Lorenz Adlon Esszimmer, paired with classic afternoon tea and evening cocktails in the Lobby Lounge & Elephant Bar.',
    reserveTableBtn: 'Reserve Table',
    spaTitle: 'A Spacious Sanctuary of Wellness',
    spaIntro:
      'Unwind across neoclassical limestone colonnades, a heated indoor pool, Finnish and steam saunas, a private fitness studio, and bespoke restorative rituals.',
    spaHoursLabel: 'Daily 06:30 – 22:00 · Treatments 09:00 – 21:00',
    spaTreatmentsTitle: 'Signature Treatments',
    requestAppointmentBtn: 'Request Appointment',
    meetingsTitle: 'Prestigious Conferences & Galas',
    meetingsIntro:
      'Only steps from the government district, host diplomatic summits, executive board meetings, and ballroom galas for up to 500 guests.',
    meetingsTableCapacity: 'Capacity',
    meetingsTableArea: 'Area',
    meetingsTableSetting: 'Setting',
    sendInquiryBtn: 'Send Inquiry',
    weddingsTitle: 'Unforgettable Celebrations',
    weddingsIntro:
      'Celebrate beside the Brandenburg Gate with bespoke floral design, vintage champagne receptions, Michelin-inspired wedding menus, and dedicated wedding specialists.',
    galleryTitle: 'Visual Impressions',
    galleryIntro: 'Selected scenes from Pariser Platz, the grand lobby atrium, private suites, fine dining, and the wellness sanctuary.',
    modifyTitle: 'Modify or Cancel Your Booking',
    modifyIntro:
      'Enter your confirmation number and last name to request date changes, room upgrades, or cancellation. Recent requests created in this session appear below.',
    resCodeLabel: 'Confirmation Number',
    lastNameLabel: 'Guest Last Name',
    actionLabel: 'Request Type',
    optModify: 'Modify dates or room category',
    optUpgrade: 'Request suite upgrade',
    optCancel: 'Cancel reservation',
    modifyNotesLabel: 'Updated Preferences or Reason',
    submitRequestBtn: 'Submit Request',
    recentRequestsTitle: 'Your Recent Requests',
    loyaltyTitle: 'Kempinski DISCOVERY',
    loyaltyIntro:
      'Unlock DISCOVERY Dollars (D$), complimentary room upgrades, early check-in, late check-out, and curated Berlin cultural experiences across 40+ hotel brands worldwide.',
    bookMemberBtn: 'Book with Member Rate',
    pressTitle: 'Press Room',
    pressIntro: 'Official announcements, culinary honors, and heritage facts from Hotel Adlon Kempinski Berlin.',
    careersTitle: 'Careers at Hotel Adlon',
    careersIntro: 'Join a passionate international team defining five-star hospitality at Pariser Platz.',
    applyBtn: 'Inquire via Concierge',
    vouchersTitle: 'Voucher Shop',
    vouchersIntro:
      'Present timeless luxury with instant digital certificates or signature presentation boxes for overnight stays, dining, and spa rituals.',
    voucherRecipientLabel: 'Recipient Name',
    voucherAmountLabel: 'Voucher Value (€)',
    voucherDeliveryLabel: 'Delivery Format',
    deliveryDigital: 'Instant Digital Voucher',
    deliveryBox: 'Signature Gift Box',
    voucherMessageLabel: 'Personal Dedication',
    orderVoucherBtn: 'Request Voucher',
    reviewsTitle: 'Guest Reviews',
    reviewsIntro: 'Verified reflections from discerning guests staying on Pariser Platz.',
    leaveReviewTitle: 'Share Your Stay',
    reviewNameLabel: 'Your Name',
    reviewOriginLabel: 'City / Country',
    reviewTitleLabel: 'Headline',
    reviewBodyLabel: 'Your Impressions',
    reviewRatingLabel: 'Rating',
    publishReviewBtn: 'Submit Review',
    bookingTitle: 'Reserve Your Stay',
    bookingIntro: 'Submit your preferred dates and details directly to the Adlon Concierge desk. When launched in Telegram, your request syncs straight to your bot.',
    serviceStay: 'Stay',
    serviceDining: 'Dining',
    serviceSpa: 'Spa',
    serviceEvent: 'Event',
    checkInLabel: 'Check-in / Date',
    checkOutLabel: 'Check-out',
    categoryLabel: 'Category / Venue',
    guestsLabel: 'Guests',
    promoLabel: 'DISCOVERY / Promo Code',
    notesLabel: 'Special Requests',
    nightsLabel: 'nights',
    estimateLabel: 'Estimated total',
    completeBookingBtn: 'Complete Reservation Request',
    bookingSuccessTitle: 'Reservation Request Received',
    footerAddress: 'Hotel Adlon Kempinski Berlin · Unter den Linden 77 · 10117 Berlin, Germany',
    footerContact: 'Tel. +49 30 2261 0 · Concierge Desk 24 Hours',
    cookieSettingsBtn: 'Cookie Settings & Privacy',
    cookieBannerText:
      'With your voluntary consent, we use optional cookies to personalize content and measure site usage.',
    cookieCustomizeBtn: 'Customize',
    cookieTitle: 'Privacy & Cookie Settings',
    cookieText:
      'With your voluntary consent, we would also like to set optional cookies for the purposes of improving site content, personalizing content, tailoring advertising to your interests, and measuring site usage. By clicking on "Allow all cookies" you are agreeing to the use of these cookies. Alternately, you can customize the cookies by clicking on "Allow selections below".',
    cookiePrivacyPrefix: 'For more information on our use of cookies, please visit our',
    cookiePrivacyLink: 'Privacy policy',
    showDetails: 'Show details ›',
    hideDetails: 'Hide details ‹',
    privacyDetailsBody:
      'Necessary cookies ensure secure booking sessions, reservation lookups, and your chosen EN/DE language setting. Optional categories (Preferences, Statistics, Marketing) remain strictly voluntary and can be changed anytime in the footer.',
    ckNecessary: 'Necessary',
    ckNecessaryDesc: 'Always active for security, language preference, and booking requests.',
    ckPreferences: 'Preferences',
    ckPreferencesDesc: 'Remembers preferred room views and dining notes.',
    ckStatistics: 'Statistics',
    ckStatisticsDesc: 'Helps measure site usage and improve editorial content.',
    ckMarketing: 'Marketing',
    ckMarketingDesc: 'Tailors seasonal offers and Kempinski privileges to your interests.',
    allowAllCookies: 'ALLOW ALL COOKIES',
    allowSelections: 'ALLOW SELECTIONS BELOW',
    necessaryOnly: 'USE NECESSARY COOKIES ONLY',
    savedCookieNotice: 'Cookie preferences saved.',
  },
  de: {
    securityTitle: 'Sicherheitshinweis zu Reservierungen',
    securityBody:
      'Zu Ihrer Sicherheit fordert das Hotel Adlon Kempinski Berlin niemals Kreditkartendaten oder Überweisungen über unbestätigte Nachrichten-Links an. Prüfen Sie offizielle Buchungsbestätigungen stets direkt in dieser Mini-App oder über kempinski.com.',
    bookBtn: 'Buchen',
    menuLabel: 'Menü',
    closeLabel: 'Schließen',
    heroWelcomePrefix: 'Willkommen zurück',
    heroEyebrow: 'Pariser Platz · Unter den Linden 77 · Berlin',
    heroHeadline: 'Das Zuhause zeitlosen Luxus',
    heroSub:
      'Direkt gegenüber dem Brandenburger Tor im Herzen Berlins trifft klassische Grandhotellerie auf ruhige zeitgenössische Gastfreundschaft.',
    heroBookCta: 'Aufenthalt reservieren',
    heroExploreCta: 'Suiten entdecken',
    overviewEyebrow: 'Hotel Adlon Kempinski Berlin',
    overviewTitle: 'Im Herzen Berlins',
    overviewDesc:
      'Im Herzen Berlins, direkt gegenüber dem Brandenburger Tor und nur wenige Schritte vom Regierungsviertel entfernt, finden Sie das legendäre Fünf-Sterne-Luxushotel Adlon Kempinski Berlin. Mit insgesamt 385 eleganten Zimmern und Suiten, zwei Spitzenrestaurants – darunter das mit einem Michelin-Stern ausgezeichnete Lorenz Adlon Esszimmer – sowie einem großzügigen Spa erfüllt das Hotel selbst höchste Ansprüche anspruchsvollster Gäste.',
    statRoomsLabel: 'Zimmer & Suiten',
    statDiningLabel: 'Spitzenrestaurants',
    statHeritageLabel: 'Luxustradition',
    statSpaLabel: 'm² Spa-Oase',
    gateEyebrow: 'Einzigartige Lage',
    gateTitle: 'Direkt am Brandenburger Tor',
    gateDesc:
      'Treten Sie hinaus auf den Pariser Platz mit Berlins berühmtestem neoklassizistischen Wahrzeichen direkt vor Augen. Von privaten Chauffeurankünften bis zu Abendstunden mit Blick auf den beleuchteten Platz trägt jeder Moment unverwechselbare Geschichte.',
    viewGalleryBtn: 'Galerie entdecken',
    viewDiningBtn: 'Restaurants & Bars',
    signaturePreviewTitle: 'Erlebnisse im Adlon',
    directoryTitle: 'Concierge-Verzeichnis',
    directorySub: 'Direkter Zugang zu allen Bereichen und Services.',
    tabOverview: 'Übersicht',
    tabSuites: 'Suiten',
    tabDining: 'Kulinarik',
    tabSpa: 'Spa',
    navOverview: 'Übersicht',
    navRooms: 'Zimmer & Suiten',
    navDining: 'Restaurants & Bars',
    navSpa: 'Luxus-Spa',
    navMeetings: 'Tagungen & Veranstaltungen',
    navWeddings: 'Hochzeiten',
    navGallery: 'Galerie',
    navModify: 'Buchung ändern oder stornieren',
    navLoyalty: 'Kempinski Treueprogramm',
    navPress: 'Pressebereich',
    navCareers: 'Karriere',
    navVouchers: 'Gutschein-Shop',
    navReviews: 'Gästebewertungen',
    roomsTitle: '385 elegante Zimmer & Suiten',
    roomsIntro:
      'Mit feinem Mahagoni, edlen Marmorbädern und ruhigem Blick auf den Pariser Platz, Unter den Linden oder den stillen Innenhof.',
    filterAll: 'Alle',
    filterRooms: 'Zimmer',
    filterSuites: 'Suiten',
    perNight: 'pro Nacht',
    uponRequest: 'Auf Anfrage',
    reserveBtn: 'Reservieren',
    diningTitle: 'Kulinarische Exzellenz im Adlon',
    diningIntro:
      'Zwei Spitzenrestaurants – darunter das mit einem Michelin-Stern ausgezeichnete Lorenz Adlon Esszimmer – ergänzt durch den legendären Afternoon Tea und Cocktails in der Lobby Lounge & Elephant Bar.',
    reserveTableBtn: 'Tisch reservieren',
    spaTitle: 'Großzügige Wellness-Oase',
    spaIntro:
      'Entspannen Sie zwischen neoklassizistischen Kalksteinsäulen im beheizten Innenpool, in finnischen und Dampfsaunen, im Fitnessstudio sowie bei maßgeschneiderten Anwendungen.',
    spaHoursLabel: 'Täglich 06:30 – 22:00 · Anwendungen 09:00 – 21:00',
    spaTreatmentsTitle: 'Ausgewählte Behandlungen',
    requestAppointmentBtn: 'Termin anfragen',
    meetingsTitle: 'Repräsentative Tagungen & Galas',
    meetingsIntro:
      'Nur wenige Schritte vom Regierungsviertel entfernt: diplomatische Empfänge, Vorstandssitzungen und festliche Ballabende für bis zu 500 Gäste.',
    meetingsTableCapacity: 'Kapazität',
    meetingsTableArea: 'Fläche',
    meetingsTableSetting: 'Bestuhlung',
    sendInquiryBtn: 'Anfrage senden',
    weddingsTitle: 'Unvergessliche Hochzeiten',
    weddingsIntro:
      'Feiern Sie direkt am Brandenburger Tor mit maßgeschneiderter Floristik, Champagnerempfang, erlesenen Festmenüs und persönlichen Hochzeitsspezialisten.',
    galleryTitle: 'Visuelle Impressionen',
    galleryIntro: 'Ausgewählte Eindrücke vom Pariser Platz, der großen Lobby, privaten Suiten, Fine Dining und dem Wellnessbereich.',
    modifyTitle: 'Buchung ändern oder stornieren',
    modifyIntro:
      'Geben Sie Ihre Bestätigungsnummer und Ihren Nachnamen ein, um Änderungen, Upgrades oder Stornierungen anzufragen. Ihre letzten Anfragen erscheinen direkt darunter.',
    resCodeLabel: 'Bestätigungsnummer',
    lastNameLabel: 'Nachname des Gastes',
    actionLabel: 'Art der Anfrage',
    optModify: 'Daten oder Zimmerkategorie ändern',
    optUpgrade: 'Suiten-Upgrade anfragen',
    optCancel: 'Reservierung stornieren',
    modifyNotesLabel: 'Gewünschte Änderung oder Hinweis',
    submitRequestBtn: 'Anfrage absenden',
    recentRequestsTitle: 'Ihre letzten Anfragen',
    loyaltyTitle: 'Kempinski DISCOVERY',
    loyaltyIntro:
      'Sammeln Sie DISCOVERY Dollars (D$), genießen Sie kostenfreie Zimmer-Upgrades, Early Check-in, Late Check-out und exklusive Berlin-Erlebnisse bei über 40 Hotelmarken weltweit.',
    bookMemberBtn: 'Mit Mitgliederrate buchen',
    pressTitle: 'Pressebereich',
    pressIntro: 'Offizielle Mitteilungen, kulinarische Auszeichnungen und Fakten zum Hotel Adlon Kempinski Berlin.',
    careersTitle: 'Karriere im Hotel Adlon',
    careersIntro: 'Werden Sie Teil eines internationalen Teams, das Fünf-Sterne-Gastfreundschaft am Pariser Platz lebt.',
    applyBtn: 'Über Concierge anfragen',
    vouchersTitle: 'Gutschein-Shop',
    vouchersIntro:
      'Verschenken Sie zeitlosen Luxus als sofortigen Digitalgutschein oder in der edlen Geschenkbox für Aufenthalte, Fine Dining und Spa-Erlebnisse.',
    voucherRecipientLabel: 'Name des Beschenkten',
    voucherAmountLabel: 'Gutscheinwert (€)',
    voucherDeliveryLabel: 'Versandart',
    deliveryDigital: 'Digitaler Sofortgutschein',
    deliveryBox: 'Edle Geschenkbox',
    voucherMessageLabel: 'Persönliche Widmung',
    orderVoucherBtn: 'Gutschein anfragen',
    reviewsTitle: 'Gästebewertungen',
    reviewsIntro: 'Ausgewählte Eindrücke anspruchsvoller Gäste am Pariser Platz.',
    leaveReviewTitle: 'Ihren Aufenthalt teilen',
    reviewNameLabel: 'Ihr Name',
    reviewOriginLabel: 'Stadt / Land',
    reviewTitleLabel: 'Überschrift',
    reviewBodyLabel: 'Ihre Eindrücke',
    reviewRatingLabel: 'Bewertung',
    publishReviewBtn: 'Bewertung senden',
    bookingTitle: 'Ihren Aufenthalt reservieren',
    bookingIntro:
      'Übermitteln Sie Ihre Wunschdaten direkt an den Adlon-Concierge. Innerhalb von Telegram wird Ihre Anfrage unmittelbar an Ihren Bot gesendet.',
    serviceStay: 'Aufenthalt',
    serviceDining: 'Restaurant',
    serviceSpa: 'Spa',
    serviceEvent: 'Event',
    checkInLabel: 'Anreise / Datum',
    checkOutLabel: 'Abreise',
    categoryLabel: 'Kategorie / Bereich',
    guestsLabel: 'Gäste',
    promoLabel: 'DISCOVERY / Code',
    notesLabel: 'Besondere Wünsche',
    nightsLabel: 'Nächte',
    estimateLabel: 'Geschätzter Gesamtpreis',
    completeBookingBtn: 'Reservierungsanfrage senden',
    bookingSuccessTitle: 'Reservierungsanfrage erhalten',
    footerAddress: 'Hotel Adlon Kempinski Berlin · Unter den Linden 77 · 10117 Berlin, Deutschland',
    footerContact: 'Tel. +49 30 2261 0 · Concierge 24 Stunden erreichbar',
    cookieSettingsBtn: 'Cookie-Einstellungen & Datenschutz',
    cookieBannerText:
      'Mit Ihrer freiwilligen Einwilligung setzen wir optionale Cookies ein, um Inhalte zu personalisieren und die Nutzung zu messen.',
    cookieCustomizeBtn: 'Anpassen',
    cookieTitle: 'Datenschutz & Cookie-Einstellungen',
    cookieText:
      'Mit Ihrer freiwilligen Einwilligung möchten wir zudem optionale Cookies setzen, um die Website-Inhalte zu verbessern, Inhalte zu personalisieren, Werbung auf Ihre Interessen abzustimmen und die Nutzung zu messen. Mit Klick auf „Alle Cookies zulassen“ stimmen Sie der Verwendung dieser Cookies zu. Alternativ können Sie die Cookies über „Auswahl unten zulassen“ anpassen.',
    cookiePrivacyPrefix: 'Weitere Informationen zur Verwendung von Cookies finden Sie in unserer',
    cookiePrivacyLink: 'Datenschutzrichtlinie',
    showDetails: 'Details anzeigen ›',
    hideDetails: 'Details verbergen ‹',
    privacyDetailsBody:
      'Notwendige Cookies sichern Buchungssitzungen, Reservierungsanfragen und Ihre Sprachwahl (EN/DE). Optionale Kategorien (Präferenzen, Statistiken, Marketing) bleiben freiwillig und lassen sich jederzeit im Footer ändern.',
    ckNecessary: 'Notwendig',
    ckNecessaryDesc: 'Stets aktiv für Sicherheit, Sprachauswahl und Buchungsanfragen.',
    ckPreferences: 'Präferenzen',
    ckPreferencesDesc: 'Merkt sich bevorzugte Ausblicke und persönliche Hinweise.',
    ckStatistics: 'Statistiken',
    ckStatisticsDesc: 'Hilft bei der Messung der Nutzung und Verbesserung unserer Inhalte.',
    ckMarketing: 'Marketing',
    ckMarketingDesc: 'Stimmt saisonale Angebote und Kempinski-Vorteile auf Ihre Interessen ab.',
    allowAllCookies: 'ALLE COOKIES ZULASSEN',
    allowSelections: 'AUSWAHL UNTEN ZULASSEN',
    necessaryOnly: 'NUR NOTWENDIGE COOKIES VERWENDEN',
    savedCookieNotice: 'Cookie-Einstellungen gespeichert.',
  },
};

export const ROOMS_CATALOG: RoomItem[] = [
  {
    id: 'executive-room',
    category: 'room',
    sizeSqm: 35,
    viewKey: 'courtyard',
    nightlyRate: 460,
    image: HOTEL_IMAGES.grandStaircase,
    en: {
      name: 'Executive Room',
      meta: '35 m² · Courtyard or Unter den Linden · King Bed',
      description:
        'Quiet classic Adlon elegance featuring warm dark wood furnishings, a marble bathroom with separate rain shower, and tailored morning service.',
      highlights: ['Marble bathroom', 'King-size bedding', 'Espresso station'],
    },
    de: {
      name: 'Executive Zimmer',
      meta: '35 m² · Innenhof oder Unter den Linden · King-Bett',
      description:
        'Ruhige klassische Adlon-Eleganz mit edlen dunklen Hölzern, Marmorbad samt separater Regendusche und aufmerksamem Morgenservice.',
      highlights: ['Marmorbad', 'King-Size-Bett', 'Espressostation'],
    },
  },
  {
    id: 'deluxe-gate',
    category: 'room',
    sizeSqm: 45,
    viewKey: 'pariser',
    nightlyRate: 640,
    image: HOTEL_IMAGES.suiteView,
    en: {
      name: 'Deluxe Room Brandenburg Gate',
      meta: '45 m² · Pariser Platz View · King or Twin',
      description:
        'Generously proportioned sanctuary with tall windows overlooking the Brandenburg Gate and the evening glow of Pariser Platz.',
      highlights: ['Direct Gate view', 'Sitting alcove', 'Heated marble floor'],
    },
    de: {
      name: 'Deluxe Zimmer Brandenburger Tor',
      meta: '45 m² · Blick Pariser Platz · King oder Twin',
      description:
        'Großzügiges Refugium mit hohen Fenstern und direktem Blick auf das Brandenburger Tor und die Abendstimmung am Pariser Platz.',
      highlights: ['Direkter Tor-Blick', 'Sitzecke', 'Beheizter Marmorboden'],
    },
  },
  {
    id: 'junior-suite',
    category: 'suite',
    sizeSqm: 60,
    viewKey: 'linden',
    nightlyRate: 920,
    image: HOTEL_IMAGES.suiteView,
    en: {
      name: 'Adlon Junior Suite',
      meta: '60 m² · Separate Living Area · Butler Option',
      description:
        'Refined residential living with custom mahogany millwork, curated art, deep soaking tub, and priority concierge assistance.',
      highlights: ['Separate salon', 'Walk-in dressing room', 'Priority concierge'],
    },
    de: {
      name: 'Adlon Junior Suite',
      meta: '60 m² · Separater Wohnbereich · Butler-Option',
      description:
        'Großzügiges Wohngefühl mit maßgefertigtem Mahagoni, kuratierter Kunst, tiefer Badewanne und bevorzugtem Concierge-Service.',
      highlights: ['Separater Salon', 'Ankleidezimmer', 'Prioritäts-Concierge'],
    },
  },
  {
    id: 'presidential-suite',
    category: 'suite',
    sizeSqm: 185,
    viewKey: 'panoramic',
    nightlyRate: null,
    image: HOTEL_IMAGES.suiteView,
    en: {
      name: 'Brandenburg Gate Presidential Suite',
      meta: '185 m² · Panoramic Gate View · Dedicated Butler',
      description:
        'Iconic residence featuring a private fireplace salon, formal dining room for eight, security vestibule, and 24-hour butler service.',
      highlights: ['Private fireplace salon', 'Dining room for 8', '24h butler service'],
    },
    de: {
      name: 'Brandenburger Tor Präsidentensuite',
      meta: '185 m² · Panoramablick · Persönlicher Butler',
      description:
        'Ikonische Residenz mit privatem Kaminsalon, Speisezimmer für acht Gäste, Sicherheitsfoyer und 24-Stunden-Butler-Service.',
      highlights: ['Privater Kaminsalon', 'Speisesalon für 8', '24h-Butler-Service'],
    },
  },
];

export const DINING_CATALOG: DiningItem[] = [
  {
    id: 'lorenz-adlon',
    image: HOTEL_IMAGES.fineDining,
    en: {
      name: 'Lorenz Adlon Esszimmer',
      meta: 'Michelin-Starred Fine Dining · Second Floor',
      description:
        'Intimate haute cuisine overlooking the Brandenburg Gate, celebrated for precision seasonal tasting menus and rare European vintages.',
      hours: 'Tue – Sat · 18:30 – 22:00',
    },
    de: {
      name: 'Lorenz Adlon Esszimmer',
      meta: 'Michelin-Stern Fine Dining · Bel Etage',
      description:
        'Intime Haute Cuisine mit direktem Blick auf das Brandenburger Tor, saisonalen Degustationsmenüs und erlesener Weinbegleitung.',
      hours: 'Di – Sa · 18:30 – 22:00',
    },
  },
  {
    id: 'brasserie-quarre',
    image: HOTEL_IMAGES.brandenburgGate,
    en: {
      name: 'Brasserie Quarré',
      meta: 'French-German Brasserie · Pariser Platz Terrace',
      description:
        'Refined Berlin classics and seasonal European dishes served from morning breakfast through late evening on the sunny square.',
      hours: 'Daily · 07:00 – 23:00',
    },
    de: {
      name: 'Brasserie Quarré',
      meta: 'Französisch-Berliner Brasserie · Terrasse Pariser Platz',
      description:
        'Verfeinerte Berliner Klassiker und saisonale europäische Küche vom Frühstück bis in den späten Abend direkt am Pariser Platz.',
      hours: 'Täglich · 07:00 – 23:00',
    },
  },
  {
    id: 'lobby-elephant-bar',
    image: HOTEL_IMAGES.grandStaircase,
    en: {
      name: 'Lobby Lounge & Elephant Bar',
      meta: 'Afternoon Tea & Signature Cocktails · Glass Dome',
      description:
        'The legendary meeting point beneath the stained-glass dome beside the elephant fountain, featuring live piano music and Champagne service.',
      hours: 'Daily · 10:00 – 01:00',
    },
    de: {
      name: 'Lobby Lounge & Elephant Bar',
      meta: 'Afternoon Tea & Cocktails · Glaskuppel',
      description:
        'Legendärer Treffpunkt unter der beleuchteten Glaskuppel am Elefantenbrunnen mit Live-Pianomusik und Champagnerservice.',
      hours: 'Täglich · 10:00 – 01:00',
    },
  },
];

export const VOUCHERS_CATALOG: VoucherItem[] = [
  {
    id: 'afternoon-tea',
    price: 135,
    en: {
      name: 'Afternoon Tea for Two',
      meta: 'Culinary Experience · Lobby Lounge',
      description: 'Fine patisserie, warm scones, delicate finger sandwiches, and two glasses of vintage Champagne.',
    },
    de: {
      name: 'Afternoon Tea für Zwei',
      meta: 'Kulinarisches Erlebnis · Lobby Lounge',
      description: 'Feine Patisserie, warme Scones, klassische Sandwiches und zwei Gläser Jahrgangschampagner.',
    },
  },
  {
    id: 'day-spa',
    price: 240,
    en: {
      name: 'Adlon Day Spa Escape',
      meta: 'Wellness Sanctuary · Full Day',
      description: 'Full-day pool, sauna, and fitness access complemented by a 60-minute signature massage.',
    },
    de: {
      name: 'Adlon Day Spa Auszeit',
      meta: 'Wellness-Oase · Ganztägig',
      description: 'Ganztägiger Zugang zu Pool, Saunen und Fitnessbereich inklusive 60-minütiger Massage.',
    },
  },
  {
    id: 'tasting-dinner',
    price: 390,
    en: {
      name: 'Evening at Lorenz Adlon Esszimmer',
      meta: 'Fine Dining · Pariser Platz',
      description: 'Curated seasonal tasting menu with sommelier aperitif overlooking the illuminated gate.',
    },
    de: {
      name: 'Abend im Lorenz Adlon Esszimmer',
      meta: 'Fine Dining · Pariser Platz',
      description: 'Saisonales Degustationsmenü inklusive Sommelier-Aperitif mit Blick auf das beleuchtete Tor.',
    },
  },
  {
    id: 'value-voucher',
    price: 250,
    isVariable: true,
    en: {
      name: 'Value Voucher Hotel Adlon',
      meta: 'Flexible Gift · Rooms, Dining & Spa',
      description: 'Redeemable toward overnight stays, suites, restaurants, and private spa treatments.',
    },
    de: {
      name: 'Wertgutschein Hotel Adlon',
      meta: 'Flexibles Geschenk · Zimmer, Kulinarik & Spa',
      description: 'Einlösbar für Übernachtungen, Suiten, Restaurants und private Spa-Anwendungen.',
    },
  },
];

export const INITIAL_REVIEWS: Record<Language, GuestReview[]> = {
  en: [
    {
      id: 'rev-1',
      author: 'Dr. Clara Hoffmann',
      origin: 'Zurich, Switzerland',
      stayContext: 'Deluxe Room Brandenburg Gate · November 2026',
      rating: 5,
      title: 'Unmatched Pariser Platz View',
      quote:
        'Waking up directly opposite the Brandenburg Gate and dining at Lorenz Adlon Esszimmer turned our Berlin weekend into a lifelong memory. Every request was handled quietly before we even asked.',
      date: '2026-11-18',
    },
    {
      id: 'rev-2',
      author: 'Marcus Bennett',
      origin: 'London, United Kingdom',
      stayContext: 'Adlon Junior Suite · October 2026',
      rating: 5,
      title: 'True Five-Star Grace',
      quote:
        'The neoclassical pool sanctuary feels miles away from city traffic, while Parliament and Unter den Linden lie right outside the lobby doors. Impeccable concierge guidance throughout.',
      date: '2026-10-29',
    },
    {
      id: 'rev-3',
      author: 'Sophie Laurent',
      origin: 'Paris, France',
      stayContext: 'Executive Room · October 2026',
      rating: 5,
      title: 'Timeless Calm Under the Glass Dome',
      quote:
        'Afternoon tea beneath the vaulted ceiling after a morning walk in Tiergarten is pure Berlin elegance.',
      date: '2026-10-04',
    },
  ],
  de: [
    {
      id: 'rev-1-de',
      author: 'Dr. Clara Hoffmann',
      origin: 'Zürich, Schweiz',
      stayContext: 'Deluxe Zimmer Brandenburger Tor · November 2026',
      rating: 5,
      title: 'Unvergleichlicher Blick auf den Pariser Platz',
      quote:
        'Das Aufwachen direkt gegenüber dem Brandenburger Tor und das Dinner im Lorenz Adlon Esszimmer machten unseren Berlin-Aufenthalt unvergesslich. Jeder Wunsch wurde diskret und aufmerksam erfüllt.',
      date: '2026-11-18',
    },
    {
      id: 'rev-2-de',
      author: 'Markus Weber',
      origin: 'München, Deutschland',
      stayContext: 'Adlon Junior Suite · Oktober 2026',
      rating: 5,
      title: 'Echte Fünf-Sterne-Souveränität',
      quote:
        'Der neoklassizistische Poolbereich wirkt wie eine ruhige Oase abseits des Trubels, während Bundestag und Unter den Linden direkt vor der Tür liegen.',
      date: '2026-10-29',
    },
    {
      id: 'rev-3-de',
      author: 'Sophie Laurent',
      origin: 'Paris, Frankreich',
      stayContext: 'Executive Zimmer · Oktober 2026',
      rating: 5,
      title: 'Zeitlose Ruhe unter der Glaskuppel',
      quote:
        'Afternoon Tea unter dem hellen Glasdach nach einem Spaziergang im Tiergarten ist Berliner Eleganz in Vollendung.',
      date: '2026-10-04',
    },
  ],
};

export const SPA_TREATMENTS = {
  en: [
    { name: 'Adlon Signature Deep Tissue Massage', duration: '60 / 90 min', price: '€175 / €240' },
    { name: 'Royal Linden Blossom Body Ritual', duration: '90 min', price: '€255' },
    { name: 'Revitalising Alpine Cellular Facial', duration: '75 min', price: '€220' },
    { name: 'Private Spa Suite for Two (Half Day)', duration: '240 min', price: '€480' },
  ],
  de: [
    { name: 'Adlon Signature Deep-Tissue-Massage', duration: '60 / 90 Min.', price: '175 € / 240 €' },
    { name: 'Königliches Lindenblüten-Körperritual', duration: '90 Min.', price: '255 €' },
    { name: 'Revitalisierendes Cellular Facial', duration: '75 Min.', price: '220 €' },
    { name: 'Private Spa Suite für Zwei (Halbtag)', duration: '240 Min.', price: '480 €' },
  ],
};

export const EVENT_SPACES = {
  en: [
    { name: 'Adlon Ballroom', area: '500 m²', capacity: '500 guests', setting: 'Gala / Reception' },
    { name: 'Bel Etage Terrace Salon', area: '260 m²', capacity: '180 guests', setting: 'Diplomatic Dinner' },
    { name: 'Palaissalon', area: '140 m²', capacity: '90 guests', setting: 'Conference / Press' },
    { name: 'Boardroom Unter den Linden', area: '58 m²', capacity: '20 guests', setting: 'Executive Summit' },
  ],
  de: [
    { name: 'Adlon Ballsaal', area: '500 m²', capacity: '500 Gäste', setting: 'Gala / Empfang' },
    { name: 'Bel Etage Terrassensalon', area: '260 m²', capacity: '180 Gäste', setting: 'Diplomatisches Dinner' },
    { name: 'Palaissalon', area: '140 m²', capacity: '90 Gäste', setting: 'Konferenz / Presse' },
    { name: 'Boardroom Unter den Linden', area: '58 m²', capacity: '20 Gäste', setting: 'Vorstandssitzung' },
  ],
};

export const LOYALTY_TIERS = {
  en: [
    { tier: 'Silver', earn: '4% D$', perk: 'Complimentary Wi-Fi & member rates' },
    { tier: 'Gold', earn: '5% D$', perk: 'Room upgrade (subject to availability), late check-out' },
    { tier: 'Platinum', earn: '6% D$', perk: 'Double upgrade, local amenity & early check-in' },
    { tier: 'Titanium', earn: '7% D$', perk: 'Guaranteed room availability & complimentary breakfast' },
  ],
  de: [
    { tier: 'Silver', earn: '4 % D$', perk: 'Kostenfreies WLAN & exklusive Mitgliederraten' },
    { tier: 'Gold', earn: '5 % D$', perk: 'Zimmer-Upgrade (nach Verfügbarkeit), Late Check-out' },
    { tier: 'Platinum', earn: '6 % D$', perk: 'Doppel-Upgrade, lokales Geschenk & Early Check-in' },
    { tier: 'Titanium', earn: '7 % D$', perk: 'Garantierte Verfügbarkeit & Frühstück inklusive' },
  ],
};

export const CAREERS_LIST = {
  en: [
    { role: 'Senior Concierge Associate', dept: 'Front Office', type: 'Full-time · Berlin' },
    { role: 'Sommelier — Lorenz Adlon Esszimmer', dept: 'Culinary', type: 'Full-time · Berlin' },
    { role: 'Guest Relations Manager (EN/DE)', dept: 'Front Office', type: 'Full-time · Berlin' },
    { role: 'Senior Spa Therapist', dept: 'Wellness', type: 'Full-time · Berlin' },
  ],
  de: [
    { role: 'Senior Concierge (m/w/d)', dept: 'Front Office', type: 'Vollzeit · Berlin' },
    { role: 'Sommelier — Lorenz Adlon Esszimmer (m/w/d)', dept: 'Kulinarik', type: 'Vollzeit · Berlin' },
    { role: 'Guest Relations Manager (EN/DE) (m/w/d)', dept: 'Front Office', type: 'Vollzeit · Berlin' },
    { role: 'Senior Spa-Therapeut (m/w/d)', dept: 'Wellness', type: 'Vollzeit · Berlin' },
  ],
};

export const PRESS_ITEMS = {
  en: [
    {
      date: 'November 2026',
      category: 'Gastronomy',
      title: 'Autumn Tasting Menu at Lorenz Adlon Esszimmer',
      summary: 'A seasonal composition celebrating regional Brandenburg harvests and classic French technique overlooking Pariser Platz.',
    },
    {
      date: 'September 2026',
      category: 'Heritage',
      title: 'Architectural Stewardship at Pariser Platz',
      summary: 'Preserving over a century of diplomatic hospitality steps from the Brandenburg Gate and Berlin’s government quarter.',
    },
    {
      date: 'July 2026',
      category: 'Wellness',
      title: 'Extended Summer Sanctuary Hours at the Adlon Spa',
      summary: 'Evening access to the neoclassical indoor pool and private spa suites for hotel guests and Berlin residents.',
    },
  ],
  de: [
    {
      date: 'November 2026',
      category: 'Gastronomie',
      title: 'Herbstmenü im Lorenz Adlon Esszimmer',
      summary: 'Saisonale Kompositionen aus Brandenburger Spitzenprodukten und klassischer französischer Küche mit Blick auf den Pariser Platz.',
    },
    {
      date: 'September 2026',
      category: 'Tradition',
      title: 'Architektonische Pflege am Pariser Platz',
      summary: 'Bewahrung von über einem Jahrhundert diplomatischer Gastfreundschaft nur wenige Schritte vom Regierungsviertel entfernt.',
    },
    {
      date: 'Juli 2026',
      category: 'Wellness',
      title: 'Erweiterte Abendzeiten im Adlon Spa',
      summary: 'Abendlicher Zugang zum neoklassizistischen Innenpool und zu den Private Spa Suites für Hausgäste.',
    },
  ],
};

export const GALLERY_PLATES = [
  {
    id: 'fig-1',
    image: HOTEL_IMAGES.grandStaircase,
    cropClass: 'object-cover object-center',
    en: 'Fig. 1 — The grand marble staircase beneath the vaulted glass dome.',
    de: 'Abb. 1 — Die große Marmortreppe unter der beleuchteten Glaskuppel.',
  },
  {
    id: 'fig-2',
    image: HOTEL_IMAGES.brandenburgGate,
    cropClass: 'object-cover object-[22%_60%] scale-[1.58] origin-[0%_48%]',
    en: 'Fig. 2 — Twilight over the Brandenburg Gate at Pariser Platz.',
    de: 'Abb. 2 — Abendstimmung am Brandenburger Tor auf dem Pariser Platz.',
  },
  {
    id: 'fig-3',
    image: HOTEL_IMAGES.suiteView,
    cropClass: 'object-cover object-center',
    en: 'Fig. 3 — Golden-hour vista from a Brandenburg Gate suite.',
    de: 'Abb. 3 — Ausblick zur goldenen Stunde aus einer Suite am Brandenburger Tor.',
  },
  {
    id: 'fig-4',
    image: HOTEL_IMAGES.fineDining,
    cropClass: 'object-cover object-center',
    en: 'Fig. 4 — Candlelit fine dining evening inside Lorenz Adlon Esszimmer.',
    de: 'Abb. 4 — Fine-Dining-Abend im Lorenz Adlon Esszimmer.',
  },
  {
    id: 'fig-5',
    image: HOTEL_IMAGES.spaPool,
    cropClass: 'object-cover object-center',
    en: 'Fig. 5 — The neoclassical limestone indoor pool sanctuary.',
    de: 'Abb. 5 — Der neoklassizistische Innenpool aus warmem Kalkstein.',
  },
];
