/**
 * ─────────────────────────────────────────────────────────────
 *  VENUE CONFIG — single file to rebrand this site.
 *  Replace phone, WhatsApp, email, address, coordinates,
 *  rates, seasonal calendar, testimonials, and photo URLs
 *  with your venue's live assets before launch.
 * ─────────────────────────────────────────────────────────────
 */

export type OccasionId = "wedding" | "corporate" | "birthday" | "exhibition";
export type SeatingLayout = "seated" | "theatre" | "standing";

/** Photography helper (swap for your own URLs or /public paths). */
export const photo = (id: number, w = 1800, h = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const venue = {
  name: "Palms Event Center",
  short: "Palms",
  tagline: "A stage for unforgettable gatherings",
  area: "Victoria Island",
  city: "Lagos",
  country: "Nigeria",
  coordsLabel: ["N 6°25′", "E 3°25′"] as const,

  phoneDisplay: "+234 (800) 000-0000",
  phoneTel: "+2348000000000",
  /** Digits only, international format — used for wa.me links */
  whatsapp: "2348000000000",
  email: "hello@palmseventcenter.example",
  /** Optional Formspree / Getform / custom JSON API endpoint */
  formEndpoint: "" as string,

  address: ["Plot 14, Adetokunbo Ademola Street", "Victoria Island, Lagos", "Nigeria"],
  landmark: "Opposite Eko Atlantic roundabout · Gate A",
  coordinates: { lat: 6.4281, lng: 3.4219 },
  hours: [
    ["Mon – Fri", "9:00 – 18:00"],
    ["Saturday", "10:00 – 16:00"],
    ["Events", "Daily, by arrangement"],
  ] as [string, string][],
  eventEnd: "Events close at 1:00am",
  holdPromise: "72-hour complimentary date hold",
  depositNote: "50% deposit secures your date · balance 14 days prior · rates excl. 7.5% VAT",

  heroImage: photo(35251372, 2200, 1500),
  heroInset: photo(35251373, 760, 560),
  quoteImage: photo(19569865, 2400, 1500),
  terraceImage: photo(10994594, 1400, 1800),
  courtyardInset: photo(35251369, 960, 1200),
  bougainvilleaInset: photo(36396576, 800, 620),
  atmosphereImage: photo(17023012, 2400, 1600),
};

/* ───────────── 02 · Occasions ───────────── */

export interface Occasion {
  id: OccasionId;
  title: string;
  label: string;
  note: string;
  seated: string;
  standing: string;
  image: string;
  imageAlt: string;
}

export const occasions: Occasion[] = [
  {
    id: "wedding",
    title: "Weddings",
    label: "Weddings",
    note: "Ceremonies, receptions & traditional engagements",
    seated: "80 – 400",
    standing: "800",
    image: photo(17023014, 1000, 1250),
    imageAlt: "Grand wedding hall dressed with white florals and warm lighting",
  },
  {
    id: "corporate",
    title: "Corporate galas",
    label: "Corporate",
    note: "Award nights, executive summits & launches",
    seated: "20 – 600",
    standing: "800",
    image: photo(9275222, 1000, 1250),
    imageAlt: "Audience seated inside an illuminated corporate hall",
  },
  {
    id: "birthday",
    title: "Private celebrations",
    label: "Birthdays",
    note: "Milestone birthdays, anniversaries & soirées",
    seated: "40 – 300",
    standing: "500",
    image: photo(17294762, 1000, 1250),
    imageAlt: "Candlelit evening reception tables arranged for a celebration",
  },
  {
    id: "exhibition",
    title: "Exhibitions",
    label: "Exhibitions",
    note: "Art fairs, runway presentations & showcases",
    seated: "60 – 300",
    standing: "1,000",
    image: photo(39863285, 1000, 1250),
    imageAlt: "Double-height glass atrium flooded with daylight",
  },
];

/* ───────────── 03 · Standards ───────────── */

export interface Guarantee {
  num: string;
  title: string;
  promise: string;
  spec: string;
}

export const guarantees: Guarantee[] = [
  {
    num: "I",
    title: "Unbroken power",
    promise: "Dual soundproof generators with seamless inverter bridge.",
    spec: "2 × 500 kVA",
  },
  {
    num: "II",
    title: "Zoned climate",
    promise: "Pre-cooled halls engineered for full-capacity comfort.",
    spec: "Silent chiller AC",
  },
  {
    num: "III",
    title: "Gated arrival",
    promise: "Covered Gate A portico, armed perimeter, and valet marshals.",
    spec: "250 bays · 6 EV",
  },
  {
    num: "IV",
    title: "Open vendors",
    promise: "Welcome your preferred caterer, band, and floral designer.",
    spec: "Commercial kitchen",
  },
];

/* ───────────── 04 · Four Hours ───────────── */

export interface LivingHour {
  time: string;
  chapter: string;
  scriptWord: string;
  room: string;
  tint: string;
  line: string;
  image: string;
  alt: string;
}

export const livingHours: LivingHour[] = [
  {
    time: "16:00",
    chapter: "Golden arrival",
    scriptWord: "anticipation",
    room: "Garden Courtyard",
    tint: "linear-gradient(135deg, rgba(66,24,42,0.72) 0%, rgba(164,92,48,0.40) 100%)",
    line: "Chilled champagne beneath royal palms as late sunlight draws long arches across limestone.",
    image: photo(36373748, 2200, 1400),
    alt: "Champagne glasses catching warm golden-hour sunlight",
  },
  {
    time: "19:30",
    chapter: "The entrance",
    scriptWord: "crescendo",
    room: "Grand Ballroom",
    tint: "linear-gradient(135deg, rgba(42,8,29,0.82) 0%, rgba(145,20,84,0.40) 100%)",
    line: "Double doors part, chandeliers dim, and four hundred guests rise beneath seven-metre plaster.",
    image: photo(33852450, 2200, 1400),
    alt: "Grand Ballroom glowing beneath crystal chandeliers",
  },
  {
    time: "21:15",
    chapter: "The toast",
    scriptWord: "devotion",
    room: "Grand Ballroom",
    tint: "linear-gradient(135deg, rgba(27,4,18,0.84) 0%, rgba(112,68,26,0.42) 100%)",
    line: "Warm taper light, plated service, and laughter carrying cleanly across every table.",
    image: photo(28988083, 2200, 1400),
    alt: "Candlelit banquet dinner table set with calla lilies",
  },
  {
    time: "00:10",
    chapter: "The encore",
    scriptWord: "euphoria",
    room: "Lantern Terrace",
    tint: "linear-gradient(135deg, rgba(24,5,19,0.86) 0%, rgba(200,29,119,0.32) 100%)",
    line: "Amber lanterns overhead, music unhurried until one in the morning, valet standing by.",
    image: photo(15937644, 2200, 1400),
    alt: "Lantern-lit outdoor terrace lounge glowing softly at night",
  },
];

/* ───────────── 05 · Access ───────────── */

export const journey = [
  { t: 0.1, time: "5 min", name: "Hotels" },
  { t: 0.29, time: "10 min", name: "Downtown VI" },
  { t: 0.5, time: "", name: "Central mark", venue: true },
  { t: 0.72, time: "20 min", name: "Lekki & Ikoyi" },
  { t: 0.93, time: "40 min", name: "Airport" },
];

export const approachRoutes = [
  {
    from: "Airport (Ikeja)",
    window: "45 – 90 min",
    route: "Airport Road to Third Mainland or Eko Bridge, following Ahmadu Bello Way into Adetokunbo Ademola Street.",
  },
  {
    from: "Lekki & Ikoyi",
    window: "20 – 50 min",
    route: "Cross via Lekki–Ikoyi Link Bridge or Ozumba Mbadiwe Avenue and turn onto Adetokunbo Ademola Street.",
  },
  {
    from: "Mainland",
    window: "45 – 90 min",
    route: "Third Mainland Bridge to Adeniji Adele, continuing via Falomo or Eko Bridge onto Ahmadu Bello Way.",
  },
  {
    from: "Ajah",
    window: "50 – 100 min",
    route: "Lekki–Epe Expressway through Lekki Phase 1 onto Ozumba Mbadiwe Avenue into Victoria Island.",
  },
];

/* ───────────── 06 · Spaces (Scroll-Driven Slideshow) ───────────── */

export interface Space {
  id: string;
  name: string;
  roman: string;
  size: string;
  from: number; // Naira, excl. VAT
  capacity: { seated: number; theatre: number; standing: number };
  images: { src: string; alt: string }[];
}

export const spaces: Space[] = [
  {
    id: "ballroom",
    name: "Grand Ballroom",
    roman: "I",
    size: "620 m²",
    from: 4500000,
    capacity: { seated: 400, theatre: 600, standing: 800 },
    images: [
      { src: photo(33852450, 2200, 1400), alt: "Grand Ballroom beneath six crystal chandeliers" },
      { src: photo(19569865, 2000, 1300), alt: "Grand Ballroom set with round banquet tables" },
      { src: photo(13834522, 2000, 1300), alt: "Chandeliers above formal dining tables" },
      { src: photo(16120247, 2000, 1300), alt: "Floral reception styling across the ballroom" },
    ],
  },
  {
    id: "courtyard",
    name: "Garden Courtyard",
    roman: "II",
    size: "420 m²",
    from: 2800000,
    capacity: { seated: 180, theatre: 240, standing: 350 },
    images: [
      { src: photo(35251373, 2200, 1400), alt: "Garden Courtyard lined with palm trees and arches" },
      { src: photo(36686998, 2000, 1300), alt: "Sunlit limestone colonnade and palms" },
      { src: photo(10994594, 2000, 1300), alt: "Lantern-lit courtyard terrace at dusk" },
    ],
  },
  {
    id: "atrium",
    name: "Glass Atrium",
    roman: "III",
    size: "510 m²",
    from: 3600000,
    capacity: { seated: 220, theatre: 300, standing: 450 },
    images: [
      { src: photo(39863285, 2200, 1400), alt: "Double-height Glass Atrium beneath natural skylight" },
      { src: photo(16481628, 2000, 1300), alt: "Glass skylight spanning the atrium courtyard" },
      { src: photo(18856050, 2000, 1300), alt: "Steel and glass interior exhibition gallery" },
    ],
  },
  {
    id: "vip",
    name: "VIP Suites",
    roman: "IV",
    size: "3 × 90 m²",
    from: 650000,
    capacity: { seated: 60, theatre: 80, standing: 120 },
    images: [
      { src: photo(16935900, 2200, 1400), alt: "Private VIP lounge suite with floral styling" },
      { src: photo(17023039, 2000, 1300), alt: "Candlelit VIP seating salon" },
      { src: photo(17001765, 2000, 1300), alt: "Private dining table arrangement" },
    ],
  },
];

export interface AddOn {
  id: string;
  name: string;
  priceLabel: string;
  baseCost: number;
  perGuest?: number;
}

export const addOns: AddOn[] = [
  {
    id: "rigging",
    name: "Stage & LED wall",
    priceLabel: "From ₦850,000",
    baseCost: 850000,
  },
  {
    id: "lighting",
    name: "Acoustic & lighting",
    priceLabel: "From ₦600,000",
    baseCost: 600000,
  },
  {
    id: "catering",
    name: "In-house catering",
    priceLabel: "₦12,000 / guest",
    baseCost: 0,
    perGuest: 12000,
  },
  {
    id: "valet",
    name: "Valet & EV parking",
    priceLabel: "From ₦180,000",
    baseCost: 180000,
  },
];

/* ───────────── 07 · Collections ───────────── */

export interface CollectionTier {
  name: string;
  subtitle: string;
  price: number;
  guests: string;
  hours: string;
  signature?: boolean;
  includes: string[];
}

export const collections: Record<OccasionId, CollectionTier[]> = {
  wedding: [
    {
      name: "Intimate Vows",
      subtitle: "Garden Courtyard or VIP Suites",
      price: 2800000,
      guests: "Up to 150 seated",
      hours: "8 hours",
      includes: [
        "Exclusive Courtyard & lantern wash",
        "Chiavari seating, tables & ivory linen",
        "Private bridal changing suite",
        "Backup power, AC & gated security",
      ],
    },
    {
      name: "The Palms Signature",
      subtitle: "Grand Ballroom",
      price: 5800000,
      guests: "Up to 320 seated",
      hours: "11 hours",
      signature: true,
      includes: [
        "Grand Ballroom & chandelier dimming",
        "Bridal suite & groom's room",
        "Elevated stage & 4K LED wall bay",
        "Senior floor director on duty",
        "Valet service for 60 vehicles",
      ],
    },
    {
      name: "Full Estate",
      subtitle: "Ballroom, Courtyard & VIP Suites",
      price: 9800000,
      guests: "Up to 400 seated · 1,000 standing",
      hours: "14 hours + setup day",
      includes: [
        "Complete private estate takeover",
        "Courtyard cocktail reception",
        "Prior-day floral & lighting access",
        "Gate A red carpet & ushers",
        "Valet service for 120 vehicles",
      ],
    },
  ],
  corporate: [
    {
      name: "Executive Forum",
      subtitle: "VIP Suites or Atrium wing",
      price: 950000,
      guests: "Up to 80 guests",
      hours: "4 hours",
      includes: [
        "Private suite or sunlit atrium wing",
        "4K projection, lectern & wireless mics",
        "Dual-line fibre internet",
        "Coffee, tea & light refreshments",
      ],
    },
    {
      name: "Summit & Launch",
      subtitle: "Grand Ballroom or Full Atrium",
      price: 2400000,
      guests: "Up to 350 theatre",
      hours: "10 hours",
      signature: true,
      includes: [
        "Full stage & LED backdrop bay",
        "Livestream-ready AV feed & technician",
        "Registration desk & signage zone",
        "Speaker green room in VIP Suite I",
        "Parking for 80 vehicles",
      ],
    },
    {
      name: "Gala & Awards",
      subtitle: "Ballroom + Courtyard",
      price: 4800000,
      guests: "Up to 400 seated · 800 standing",
      hours: "9 hours",
      includes: [
        "Courtyard welcome & press carpet",
        "Theatrical award lighting & sound desk",
        "Full banquet kitchen & tableware",
        "Valet service for 100 vehicles",
      ],
    },
  ],
  birthday: [
    {
      name: "Velvet Soirée",
      subtitle: "VIP Suites",
      price: 750000,
      guests: "Up to 60 seated",
      hours: "6 hours",
      includes: [
        "Private lounge & marble cocktail bar",
        "Candle styling & sound hookup",
        "Dedicated host & private lift",
        "Backup power & security",
      ],
    },
    {
      name: "Lantern Celebration",
      subtitle: "Garden Courtyard",
      price: 1950000,
      guests: "Up to 180 seated · 350 standing",
      hours: "8 hours",
      signature: true,
      includes: [
        "Covered palm colonnade & festoons",
        "DJ booth & dance-floor lighting",
        "Tables, chairs, linen & bar glassware",
        "Floor host & parking for 45 cars",
      ],
    },
    {
      name: "Grand Milestone",
      subtitle: "Grand Ballroom",
      price: 3800000,
      guests: "Up to 400 seated · 800 standing",
      hours: "10 hours",
      includes: [
        "Full Grand Ballroom until 1:00am",
        "Live-band stage & atmospheric lighting",
        "Private celebrant changing suite",
        "Red carpet & valet for 70 cars",
      ],
    },
  ],
  exhibition: [
    {
      name: "Preview Salon",
      subtitle: "Glass Atrium east wing",
      price: 1650000,
      guests: "Up to 180 standing",
      hours: "8 hours",
      includes: [
        "UV-filtered natural skylight",
        "Gallery rail & plinth access",
        "Private collector lounge",
        "Security & climate control",
      ],
    },
    {
      name: "Full Pavilion",
      subtitle: "Glass Atrium",
      price: 3600000,
      guests: "Up to 450 standing",
      hours: "12 hours",
      signature: true,
      includes: [
        "510 m² unobstructed gallery floor",
        "Ground-level vehicle loading bay",
        "Motorised blackout drapery",
        "Overhead truss rigging & 3-phase power",
      ],
    },
    {
      name: "Multi-Day Fair",
      subtitle: "Atrium + Courtyard",
      price: 7200000,
      guests: "Up to 1,000 flow",
      hours: "3 days",
      includes: [
        "Indoor pavilion & shaded courtyard",
        "24-hour overnight inventory watch",
        "High-density vendor Wi-Fi",
        "Dedicated loading marshals",
      ],
    },
  ],
};

export type AvailabilityStatus = "open" | "limited" | "waitlist";
export const seasonalCalendar: { month: string; status: AvailabilityStatus; note: string }[] = [
  { month: "May", status: "limited", note: "2 Saturdays left" },
  { month: "Jun", status: "open", note: "Open" },
  { month: "Jul", status: "open", note: "Open" },
  { month: "Aug", status: "limited", note: "3 Saturdays left" },
  { month: "Sep", status: "open", note: "Open" },
  { month: "Oct", status: "limited", note: "2 Saturdays left" },
  { month: "Nov", status: "limited", note: "1 Saturday left" },
  { month: "Dec", status: "waitlist", note: "Waitlist" },
];

/* ───────────── 08 · Host Notes ───────────── */

export interface HostLetter {
  roman: string;
  quote: string;
  host: string;
  occasion: string;
  room: string;
  image: string;
  alt: string;
}

export const hostLetters: HostLetter[] = [
  {
    roman: "I",
    quote:
      "My mother still talks about how cool the hall stayed while four hundred relatives danced in full aso-oke. Seeing the chandelier entrance photographs brought every second back.",
    host: "Tolu & Chidi N.",
    occasion: "Wedding Reception",
    room: "Full Estate",
    image: photo(11087124, 1000, 1200),
    alt: "Couple dancing during their wedding celebration",
  },
  {
    roman: "II",
    quote:
      "Every lighting cue landed on the second, our livestream never flickered, and valet cleared eighty executive vehicles in under twenty minutes.",
    host: "Ngozi Adeyemi",
    occasion: "Meridian Group · Annual Gala",
    room: "Grand Ballroom",
    image: photo(35335992, 1000, 1200),
    alt: "Speaker addressing an executive audience",
  },
  {
    roman: "III",
    quote:
      "Watching old friends clink glasses beneath the palms and lanterns past midnight felt effortless from the very first arrival.",
    host: "Babatunde O.",
    occasion: "50th Birthday Soirée",
    room: "Garden Courtyard",
    image: photo(8459365, 1000, 1200),
    alt: "Friends raising champagne glasses in an evening toast",
  },
  {
    roman: "IV",
    quote:
      "Crisp gallery daylight let our collection breathe at noon; by eight, the blackout drapes closed and the atrium became pure theatre.",
    host: "Zara Mensah",
    occasion: "Atelier Sol · Exhibition",
    room: "Glass Atrium",
    image: photo(16481628, 1000, 1200),
    alt: "Glass skylight illuminating an exhibition floor",
  },
];

/* ───────────── Legal Notices ───────────── */

export const legalDocs: Record<string, { title: string; body: string[] }> = {
  Privacy: {
    title: "Privacy policy",
    body: [
      "Contact details shared via our viewing or inquiry forms are used solely to verify date availability, prepare tailored quotations, and coordinate private tours.",
      "We never sell or share guest information with third parties. To update or remove your inquiry details, contact our events desk directly.",
    ],
  },
  "Terms of hire": {
    title: "Terms of hire",
    body: [
      "Published rates are starting figures in Nigerian Naira and exclude 7.5% VAT. Available dates may be placed on a complimentary 72-hour hold while you view the estate.",
      "Confirmed reservations require a 50% booking deposit, with the remaining balance due 14 days before the event. Live music and DJs conclude at 1:00am. Bookings may be rescheduled once without penalty with 30 days' written notice, subject to availability.",
    ],
  },
  Cookies: {
    title: "Cookie policy",
    body: [
      "This site uses essential local browser storage solely to remember your cookie preference and arrival state.",
    ],
  },
  Accessibility: {
    title: "Accessibility",
    body: [
      "All main event areas — Gate A arrival, Grand Ballroom, Garden Courtyard, and Glass Atrium — provide step-free ground access, with dedicated lift service to the VIP Suites.",
    ],
  },
};

export const naira = (n: number) => "₦" + Math.round(n).toLocaleString("en-NG");
