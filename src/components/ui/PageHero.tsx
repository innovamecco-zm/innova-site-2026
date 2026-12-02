import type { ReactNode } from 'react'
import { SectionHeader } from './SectionHeader'
import { BRAND, type Brand } from '../../lib/brand'

interface PageHeroProps {
  eyebrow?: string
  heading: ReactNode
  body?: ReactNode
  /** Rendered above the heading (e.g. a product lockup). */
  top?: ReactNode
  /** A product brand swaps the Meco gradient glow for one in that product's colour. */
  brand?: Brand
  children?: ReactNode
}

/** Top header for inner pages: h1 + intro, over a faint grid and glow. */
export function PageHero({ eyebrow, heading, body, top, brand = 'meco', children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-64 left-1/2 h-[520px] w-[960px] -translate-x-1/2 ${
          brand === 'meco' ? 'opacity-25' : 'opacity-30'
        } ${BRAND[brand].glow}`}
      />
      <div className="container-x relative flex flex-col gap-8 pb-16 pt-16 sm:pb-24 sm:pt-24">
        {top}
        <SectionHeader level={1} eyebrow={eyebrow} heading={heading} body={body} brand={brand} />
        {children}
      </div>
    </section>
  )
}
