import type { LucideIcon } from 'lucide-react'
import { Database, FileText, Inbox, MessageCircle, Smartphone, Users, Workflow } from 'lucide-react'
import { APHUNZI } from './site'


export interface Feature {
  icon: LucideIcon
  title: string
  body: string
}

export const ZED_INTRO = {
  eyebrow: 'Our product',
  tagline: 'The CRM for Zambian SMEs, priced in Kwacha.',
  body: 'Leads, contacts, quotes and customer emails on one record, on a laptop at the office or a phone on the road.',
  byline: 'by Meco Innova Ltd, Lusaka',
  // "No credit card" — see TODO(owner) on ZED_CRM.noCard (src/content/site.ts).
  noCard: 'No credit card. Pay by mobile money or cash when you’re ready.',
}

export const ZED_SCREENS_COPY = {
  eyebrow: 'On any screen',
  heading: 'Install it on your phone. No app store.',
  body: 'Use Zed CRM in the browser at your desk, then add it to your phone’s home screen for when you’re out seeing customers.',
}

export const ZED_FEATURES: Feature[] = [
  { icon: Workflow, title: 'Leads & pipeline', body: 'See every lead by stage, from first call to won or lost, and who on your team owns it.' },
  { icon: Users, title: 'Contacts', body: 'People and organisations in one place, with the full history of every conversation.' },
  { icon: FileText, title: 'Quotations', body: 'Build and send quotes in Kwacha straight from the deal you’re working on.' },
  { icon: Inbox, title: 'Email inside the CRM', body: 'Each business gets its own inbox in Zed CRM, so emails sit next to the customer they belong to.' },
  { icon: MessageCircle, title: 'Click-to-call & WhatsApp', body: 'Call or message a customer from their record in one tap.' },
  { icon: Smartphone, title: 'Works on your phone', body: 'Install Zed CRM as an app on Android or iPhone. No app store needed.' },
  { icon: Database, title: 'Your data, kept separate', body: 'Every business’s records are kept on their own, never mixed with anyone else’s.' },
]

export interface Screen {
  src: string
  alt: string
  width: number
  height: number
}

/**
 * Screens shown in the layered product card.
 * TODO(placeholder): drop real 2x WebP/AVIF screenshots into /public/screens/ and update these paths.
 */
export const ZED_SCREENS: Screen[] = [
  { src: '/screens/zed-pipeline.svg', alt: 'Zed CRM pipeline board with deals grouped by stage', width: 1280, height: 800 },
  { src: '/screens/zed-contact.svg', alt: 'Zed CRM contact record with an activity timeline', width: 1280, height: 800 },
  { src: '/screens/zed-mobile.svg', alt: 'Zed CRM installed as an app on a phone', width: 390, height: 780 },
]

// ── Msika ──────────────────────────────────────────────────────────────────────────

export const MSIKA_PAGE = {
  byline: 'by Meco Innova Ltd, Lusaka',
  heading: 'Find it, compare the price, know exactly where the stall is.',
  body: 'Msika puts Lusaka’s market traders online. Every stall gets a page with its products, prices in Kwacha, a WhatsApp button and its exact spot in the market.',
  primary: 'Visit Msika',
  secondary: 'List your stall',
  buyers: {
    heading: 'For buyers',
    points: [
      'Search across every market at once',
      'Compare prices before you leave home',
      'Message the trader on WhatsApp, then walk straight to their stall',
    ],
  },
  traders: {
    heading: 'For traders',
    points: [
      'Sign up on your phone with your WhatsApp number',
      'Add your products with a photo and a price',
      'Get a QR sign for your stall so customers can find you again',
    ],
  },
  verified: {
    heading: 'Verified stalls',
    body: 'Stalls with a verified badge have been checked by our team by phone or in person, so you know there’s a real trader at a real stall.',
  },
  pricing: {
    heading: 'Pricing for traders',
  },
}

// ── Aphunzi (school management) ───────────────────────────────────────────────────────

export const APHUNZI_PAGE = {
  byline: 'by Meco Innova Ltd, Lusaka',
  heading: 'School management that keeps working when the internet doesn’t.',
  body: `${APHUNZI.name} keeps your school’s records in one place. It runs in the browser, keeps working offline, and syncs everything when the connection comes back.`,
  /** For schools joining (contact form, preselected) and for schools already on it (aphunzi.com). */
  primary: 'Get your school on Aphunzi',
  secondary: 'Find your school',
  featuresHeading: 'Features',
}

// ── /products ──────────────────────────────────────────────────────────────────────

export const PRODUCTS_PAGE = {
  eyebrow: 'Products',
  heading: 'Software we build and run in Lusaka.',
  body: 'Three products, each built for a problem we kept seeing in Zambian businesses and markets. All priced in Kwacha, and all supported by the same team.',
}

/** One-line descriptions used in the nav dropdown, footer and product cards. */
export const PRODUCT_LINES = {
  zed: 'CRM for sales teams, priced in Kwacha',
  msika: 'Find Lusaka market stalls and order on WhatsApp',
  aphunzi: 'School management that works offline',
}
