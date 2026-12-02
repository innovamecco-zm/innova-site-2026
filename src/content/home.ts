import { CURRENCY, PLANS } from './pricing'
import { MSIKA, APHUNZI, ZED_CRM } from './site'

export const HERO = {
  eyebrow: 'Meco Innova Ltd · Lusaka, Zambia',
  headline: 'One Lusaka team for your software, your website and your IT.',
  sub: `We make ${ZED_CRM.name} for sales teams, ${MSIKA.name} for Lusaka’s market traders, and ${APHUNZI.inline} for schools. We also set up and look after websites, business email and IT for Zambian companies.`,
  primaryCta: 'Talk to us',
  secondaryCta: 'See our products',
}

/** "What we make": three product cards, then a full-width Services card. */
export const WHAT_WE_MAKE = {
  heading: 'What we make',
  zed: {
    body: 'For your sales team. Track leads, send quotes in Kwacha, and email or WhatsApp customers from their record.',
    meta: `From ${CURRENCY}${PLANS[0].price}/month · ${ZED_CRM.trial}`,
    cta: 'Explore Zed CRM',
  },
  msika: {
    body: 'For buyers and market traders. Search every Lusaka market, see the price, and know exactly which stall to walk to.',
    meta: MSIKA.pricingShort,
    cta: 'Explore Msika',
  },
  aphunzi: {
    body: 'For schools. Attendance, marks, report cards and fees in one system that keeps working when the internet drops.',
    cta: 'Explore Aphunzi',
  },
  services: {
    label: 'Websites, email & IT',
    title: 'Services',
    body: 'For your office. Your website, email on your own domain, devices, accounts and backups, looked after by one team.',
    cta: 'See services',
  },
}

export const WHY = {
  eyebrow: 'Why Meco Innova',
  heading: 'Local, reachable, and on WhatsApp.',
  points: [
    {
      title: 'Local',
      body: 'We’re based in Lusaka and price everything in Kwacha, so you never pay for exchange rates or a dollar card.',
    },
    {
      title: 'We stay on',
      body: 'We don’t hand over and disappear. We host, look after and fix what we build for you.',
    },
    {
      title: 'Human support',
      body: 'Message us on WhatsApp and you reach the people who built your system, not a call centre.',
    },
  ],
}

export type CtaVariant = 'company' | 'services' | 'zed' | 'msika' | 'aphunzi'

/** Closing CTA band, one variant per context. */
export const CTA_BANDS: Record<
  CtaVariant,
  { heading: string; /** Empty = no body line. */ body: string; primary: string; primaryTo: string; secondary: string }
> = {
  company: {
    heading: 'Tell us what you’re working on.',
    body: 'Whether it’s Zed CRM or your website and email, start with a message.',
    primary: 'Talk to us',
    primaryTo: '/contact',
    secondary: 'WhatsApp us',
  },
  services: {
    heading: 'Need a website, email or IT sorted?',
    body: 'Tell us what you have now and what you need. We’ll come back with a written scope and a price in Kwacha.',
    primary: 'Get a quote',
    primaryTo: '/contact?need=services',
    secondary: 'WhatsApp us',
  },
  zed: {
    heading: `Try Zed CRM free for ${ZED_CRM.trialDays} days.`,
    // "No card needed" — see TODO(owner) on ZED_CRM.noCard.
    body: 'No card needed. Sign up, add your team, and pay by mobile money or cash only when you’re ready.',
    primary: 'Start free trial',
    primaryTo: ZED_CRM.signupUrl,
    secondary: 'Ask about Zed CRM',
  },
  msika: {
    heading: 'Get your stall on Msika.',
    body: 'It takes a few minutes on your phone.',
    primary: 'List your stall',
    primaryTo: MSIKA.signupUrl,
    secondary: 'WhatsApp us',
  },
  aphunzi: {
    heading: 'See it working in your school.',
    body: '',
    primary: 'Get your school on Aphunzi',
    primaryTo: '/contact?need=schools',
    secondary: 'WhatsApp us',
  },
}
