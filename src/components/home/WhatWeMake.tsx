import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { WHAT_WE_MAKE } from '../../content/home'
import { BRAND, type Brand } from '../../lib/brand'
import { Reveal, RevealItem } from '../../lib/motion'
import { LogoMark, MsikaLogo, AphunziLogo, ZedLogo } from '../brand/Logo'
import { ButtonLink } from '../ui/ButtonLink'

interface CardProps {
  brand: Brand
  logo: ReactNode
  body: string
  meta?: string
  cta: string
  to: string
  label?: string
  wide?: boolean
}

/** One card in "What we make". Each card uses only its own brand. */
function MakeCard({ brand, logo, body, meta, cta, to, label, wide }: CardProps) {
  const b = BRAND[brand]
  return (
    <RevealItem as="li" className={`h-full ${wide ? 'md:col-span-3' : ''}`}>
      <div
        className={`card ${b.edge} ${b.scope} flex h-full flex-col gap-4 p-6 sm:p-8 ${
          wide ? 'md:flex-row md:items-center md:justify-between md:gap-8' : ''
        }`}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3>{logo}</h3>
            {label && <span className="rounded-full border border-line px-3 py-1 text-[12px] text-fg/80">{label}</span>}
          </div>
          <p className="text-[16px] leading-[1.6] text-fg/85">{body}</p>
          {meta && <p className="text-[14px] font-medium text-muted">{meta}</p>}
        </div>
        <div className={`pt-2 ${wide ? 'md:shrink-0 md:pt-0' : 'mt-auto'}`}>
          <ButtonLink to={to} brand={brand} size="sm">
            {cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </RevealItem>
  )
}

/** Home: three product cards in a row, then a full-width Services card. */
export function WhatWeMake() {
  const { heading, zed, msika, aphunzi, services } = WHAT_WE_MAKE
  return (
    <section aria-labelledby="what-we-make-heading" className="pb-16 sm:pb-24">
      <div className="container-x flex flex-col gap-8">
        <h2 id="what-we-make-heading" className="text-[28px] font-semibold leading-[1.15] sm:text-[36px]">
          {heading}
        </h2>
        <Reveal as="ul" className="grid gap-4 md:grid-cols-3">
          <MakeCard brand="zed" logo={<ZedLogo />} body={zed.body} meta={zed.meta} cta={zed.cta} to="/products/zed-crm" />
          <MakeCard brand="msika" logo={<MsikaLogo />} body={msika.body} meta={msika.meta} cta={msika.cta} to="/products/msika" />
          <MakeCard brand="aphunzi" logo={<AphunziLogo />} body={aphunzi.body} cta={aphunzi.cta} to="/products/aphunzi" />
          <MakeCard
            brand="meco"
            wide
            label={services.label}
            logo={
              <span className="inline-flex items-center gap-2 text-[16px] font-semibold tracking-[-0.02em]">
                <LogoMark className="h-5 w-auto" />
                {services.title}
              </span>
            }
            body={services.body}
            cta={services.cta}
            to="/services"
          />
        </Reveal>
      </div>
    </section>
  )
}
