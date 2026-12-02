import { PRODUCT_LINES } from './products'
import { MSIKA, APHUNZI, ZED_CRM } from './site'

export type ProductKey = 'zed' | 'msika' | 'aphunzi'

export interface NavItem {
  label: string
  to: string
}

export interface ProductNavItem extends NavItem {
  product: ProductKey
  /** One-line description shown under the name. */
  line: string
}

/** The "Products" dropdown (desktop) / expandable group (mobile). */
export const PRODUCT_NAV: ProductNavItem[] = [
  { product: 'zed', label: ZED_CRM.name, to: '/products/zed-crm', line: PRODUCT_LINES.zed },
  { product: 'msika', label: MSIKA.name, to: '/products/msika', line: PRODUCT_LINES.msika },
  { product: 'aphunzi', label: APHUNZI.name, to: '/products/aphunzi', line: PRODUCT_LINES.aphunzi },
]

export const ALL_PRODUCTS: NavItem = { label: 'All products', to: '/products' }

/** Top-level links after the Products menu. */
export const NAV: NavItem[] = [
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const FOOTER_LINKS: { heading: string; links: NavItem[] }[] = [
  {
    heading: 'Products',
    links: [...PRODUCT_NAV.map(({ label, to }) => ({ label, to })), ALL_PRODUCTS],
  },
  {
    heading: 'Services',
    links: [{ label: 'Overview', to: '/services' }],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Work', to: '/work' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

/** Section anchors in the Zed CRM product sub-bar. */
export const ZED_SUBNAV: NavItem[] = [
  { label: 'Features', to: '#features' },
  { label: 'Pricing', to: '#pricing' },
  { label: 'FAQ', to: '#faq' },
]

/** Section anchors in the Msika product sub-bar. */
export const MSIKA_SUBNAV: NavItem[] = [
  { label: 'For buyers', to: '#buyers' },
  { label: 'For traders', to: '#traders' },
  { label: 'FAQ', to: '#faq' },
]
