/**
 * Global site constants. Edit values here — components read from this file.
 */

/** Zed CRM: live at zedcrms.com. */
export const ZED_CRM = {
  name: 'Zed CRM',
  url: 'https://zedcrms.com',
  signupUrl: 'https://zedcrms.com/register',
  /** Trial length in days (14 since 23 Oct 2026, confirmed by the owner). */
  trialDays: 14,
  /** As shown in copy: "14-day free trial". */
  trial: '14-day free trial',
  // TODO(owner): confirm "no credit card needed" is still true with the 14-day trial.
  noCard: true,
} as const

/** Msika ("market" in Nyanja): live at kumsika.app. */
export const MSIKA = {
  name: 'Msika',
  tagline: 'Lusaka Market Stalls',
  /** From Msika's own site; used as the hero eyebrow on /products/msika. */
  hook: 'Know the price before you bargain.',
  url: 'https://kumsika.app',
  signupUrl: 'https://kumsika.app/seller/register',
  // TODO(owner): confirm Msika's WhatsApp number (notes show both 0767030735 and 0777287072). Used everywhere.
  whatsapp: { number: '+260 767 030 735', digits: '260767030735' },
  /** Page wording / card wording. Listing is free; no pilot or paid-plan wording. */
  pricing: 'Free to list your stall.',
  pricingShort: 'Free for traders',
  /** The owner's logo files (public/brand/msika/). The horizontal logo's ink wordmark is recoloured
   *  to Msika cream in the on-dark variant, since the original is drawn for light backgrounds. */
  logo: {
    horizontal: '/brand/msika/msika-logo-horizontal.svg',
    horizontalOnDark: '/brand/msika/msika-logo-horizontal-on-dark.svg',
    icon: '/brand/msika/msika-icon.svg',
  },
} as const

/** Aphunzi: school management system, live at aphunzi.com; schools can sign up now. No pricing on the site. */
export const APHUNZI = {
  /** `name` for headings and lockups, `inline` mid-sentence. */
  name: 'Aphunzi',
  inline: 'Aphunzi',
  url: 'https://aphunzi.com',
  logo: { icon: '/brand/aphunzi/icon.svg', icon192: '/brand/aphunzi/icon-192.png' },
  /** From the live app. */
  features: [
    'Works offline and syncs when the connection returns',
    'Attendance registers: present, absent, late, excused',
    'Marks entry, broadsheets and printable report cards',
    'Fee payments with receipts and balances',
    'Promoting pupils to the next class',
    'SMS messages to parents',
    'Each school gets its own address (e.g. yourschool.aphunzi.com) and installs on the home screen',
  ] as string[],
} as const

export const SITE = {
  name: 'Meco Innova',
  legalName: 'Meco Innova Ltd',
  url: 'https://mecoinnova.com',
  descriptor: `Meco Innova Ltd is a Lusaka software company. We make ${ZED_CRM.name}, ${MSIKA.name} and ${APHUNZI.inline}, and we set up and look after websites, email and IT for Zambian businesses.`,
  /** Used for JSON-LD Organization / LocalBusiness `description`. */
  schemaDescription: `Lusaka software company. Makes ${ZED_CRM.name} (a CRM priced in Kwacha), ${MSIKA.name} (an online directory of Lusaka market stalls) and ${APHUNZI.name} (school management), and provides websites, business email and IT services.`,
  foundingYear: 2026,
  city: 'Lusaka',
  country: 'Zambia',
  countryCode: 'ZM',
  // TODO(owner): confirm the hello@mecoinnova.com inbox exists before launch.
  email: 'hello@mecoinnova.com',
  whatsappNumber: '+260 767 030 735',
  whatsappDigits: '260767030735',
} as const

/** Base WhatsApp link (no prefill). Used for the QR code and JSON-LD. */
export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappDigits}`

const waTo = (digits: string, text: string) => `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
const wa = (text: string) => waTo(SITE.whatsappDigits, text)

/** Every WhatsApp link picks the prefill that matches its context. */
export const WHATSAPP_URLS = {
  meco: wa('Hi Meco Innova'),
  /** Zed CRM sales and product questions. */
  zed: wa('Hi, I’d like to know more about Zed CRM'),
  /** Existing Zed CRM customers who need help with their account. */
  zedSupport: wa('Hi, I need help with my Zed CRM account'),
  services: wa('Hi Meco Innova, I need help with my website, email or IT'),
  /** Msika, on Msika's own number. */
  msika: waTo(MSIKA.whatsapp.digits, 'Hi Msika, I’d like to list my stall'),
  aphunzi: wa('Hi Meco Innova, I’d like to get my school on Aphunzi'),
} as const

/** Payment methods accepted for Zed CRM. */
export const PAYMENT_METHODS = 'Airtel Money, MTN MoMo, Zamtel Kwacha or cash'

export const TRUST_LINE = ['Lusaka-based', 'PACRA registered', 'Priced in Kwacha'] as const

/** Per the FAEO letter of 24 Aug 2026, Zed CRM is what was selected. */
export const RECOGNITION =
  'Zed CRM was selected as a winning innovation by the FAEO Women in Engineering Committee and exhibited at the 12th UNESCO Africa Engineering Week, Dar es Salaam, September 2026.'

/** Short form, used as a badge on the Zed CRM page. */
export const RECOGNITION_BADGE = 'Winning innovation · FAEO Women in Engineering · UNESCO Africa Engineering Week 2026'

/**
 * Contact form endpoint: public/api/lead.php, which turns each enquiry into a lead in
 * Meco Innova's Zed CRM. Override with VITE_CONTACT_ENDPOINT in .env if needed.
 */
export const CONTACT_ENDPOINT: string = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/lead.php'
