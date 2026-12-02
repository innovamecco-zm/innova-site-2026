import { CURRENCY, PLANS } from './pricing'
import { MSIKA, APHUNZI, SITE, ZED_CRM } from './site'

export interface RouteMeta {
  path: string
  title: string
  description: string
  /** Include in sitemap.xml. */
  index?: boolean
  /** Route-specific Open Graph image (defaults to /og-image.png). */
  ogImage?: string
}

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    title: 'Meco Innova | Software and IT for Zambian businesses',
    description:
      `Meco Innova is a Lusaka software company. We make Zed CRM, a CRM priced in Kwacha from ${CURRENCY}${PLANS[0].price} a month, and run websites, business email and IT for Zambian businesses.`,
    index: true,
  },
  {
    path: '/products',
    title: 'Products | Meco Innova',
    description: `Software Meco Innova builds and runs in Lusaka: ${ZED_CRM.name} for sales teams, ${MSIKA.name} for Lusaka’s market traders, and ${APHUNZI.inline} for schools. All priced in Kwacha.`,
    index: true,
  },
  {
    path: '/products/msika',
    title: `${MSIKA.name} — ${MSIKA.tagline} | Meco Innova`,
    ogImage: '/og-msika.png',
    description:
      'Msika puts Lusaka’s market traders online. Search every market, compare prices in Kwacha, message the trader on WhatsApp and walk straight to their stall.',
    index: true,
  },
  {
    path: '/products/aphunzi',
    title: `${APHUNZI.name} — School management that works offline | Meco Innova`,
    ogImage: '/og-aphunzi.png',
    description: `${APHUNZI.name} by Meco Innova: attendance, marks, report cards, fees and SMS to parents in one school system that keeps working offline and syncs when the connection comes back.`,
    index: true,
  },
  {
    path: '/products/zed-crm',
    title: 'Zed CRM — The Kwacha-priced CRM for Zambian SMEs | Meco Innova',
    ogImage: '/og-zed-crm.png',
    description:
      `Leads, pipeline, contacts, quotations and email in one CRM. Works on your phone, priced in Kwacha. Start with a ${ZED_CRM.trial}, no credit card.`,
    index: true,
  },
  {
    path: '/services',
    title: 'Websites, business email and IT in Lusaka | Meco Innova',
    description:
      'Meco Innova sets up and looks after websites, business email and domains, custom software and IT for Zambian businesses, priced in Kwacha.',
    index: true,
  },
  {
    path: '/work',
    title: 'Client work | Meco Innova',
    description: 'Client work from Meco Innova: a civic platform for Zambia’s 2026 elections, managed website, email and IT for a Lusaka procurement firm, and the website for Empire IT Solutions.',
    index: true,
  },
  {
    path: '/about',
    title: 'About us | Meco Innova',
    description: 'Meet the Lusaka team behind Zed CRM and our website, email and IT services, and why we build software priced in Kwacha.',
    index: true,
  },
  {
    path: '/contact',
    title: 'Contact us | Meco Innova',
    description: `Talk to Meco Innova about Zed CRM, websites, email or IT. Message us on WhatsApp at ${SITE.whatsappNumber} or send the form.`,
    index: true,
  },
  {
    path: '/404',
    title: 'Page not found | Meco Innova',
    description: 'This page does not exist. Head back to the Meco Innova home page.',
  },
]

/** Old-site URLs that now redirect (prerendered meta-refresh pages). */
export const REDIRECTS: Record<string, string> = {
  '/get-started': '/products/zed-crm',
  '/compliance': '/about',
  '/products/schools': '/products/aphunzi',
}

export const NOT_FOUND_META = ROUTES[ROUTES.length - 1]

export const getRouteMeta = (path: string): RouteMeta => {
  const clean = path !== '/' ? path.replace(/\/+$/, '') : path
  return ROUTES.find((r) => r.path === clean) ?? NOT_FOUND_META
}
