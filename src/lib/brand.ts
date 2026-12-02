/**
 * Brands: Meco Innova (the company) and its products. Each product has its own colour and
 * logo; a product colour never appears in company sections, and the Meco gradient never
 * appears inside a product section. CSS for the product classes lives in index.css.
 */
export type Brand = 'meco' | 'zed' | 'msika' | 'aphunzi'

interface BrandClasses {
  /** Added to .btn (empty = company styles). */
  btn: string
  /** Wraps a product surface: focus rings and links in the brand tint. */
  scope: string
  /** Card edge: Meco gradient for the company, solid edge light for products. */
  edge: string
  /** Eyebrow rule. */
  rule: string
  /** Hero / band glow (Tailwind arbitrary background). */
  glow: string
  /** Icons and check marks on dark. */
  icon: string
  /** Tilt-card hover border. */
  hoverBorder: string
}

const MECO_GLOW =
  '[background:radial-gradient(closest-side,var(--purple),color-mix(in_srgb,var(--blue)_40%,transparent)_55%,transparent)]'

export const BRAND: Record<Brand, BrandClasses> = {
  meco: {
    btn: '',
    scope: '',
    edge: 'edge-glow',
    rule: 'bg-[image:var(--brand-gradient)]',
    glow: MECO_GLOW,
    icon: 'text-blue-text',
    hoverBorder: 'hover:border-line-strong',
  },
  zed: {
    btn: 'btn-zed',
    scope: 'zed-scope',
    edge: 'edge-zed',
    rule: 'bg-zed',
    glow: '[background:radial-gradient(closest-side,var(--zed-blue),transparent)]',
    icon: 'text-zed',
    hoverBorder: 'hover:border-zed/60',
  },
  msika: {
    btn: 'btn-msika',
    scope: 'msika-scope',
    edge: 'edge-msika',
    rule: 'bg-msika-orange',
    glow: '[background:radial-gradient(closest-side,var(--msika-green),transparent)]',
    icon: 'text-msika-text',
    hoverBorder: 'hover:border-msika/70',
  },
  aphunzi: {
    btn: 'btn-aphunzi',
    scope: 'aphunzi-scope',
    edge: 'edge-aphunzi',
    rule: 'bg-aphunzi-text',
    glow: '[background:radial-gradient(closest-side,var(--aphunzi),transparent)]',
    icon: 'text-aphunzi-text',
    hoverBorder: 'hover:border-aphunzi-text/60',
  },
}
